import axios, {
  AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";
import { useAuthStore } from "@/store/auth";
import type { ApiErrorResponse } from "@/types/api-error";

type RefreshResponse = { access: string };

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:8000";

const API_V1 = `${BASE_URL}/api/v1/`;

export const http: AxiosInstance = axios.create({
  baseURL: API_V1,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});

type RetryableRequestConfig = InternalAxiosRequestConfig & { _retry?: boolean };

let isRefreshing = false;

const queue: Array<{
  resolve: (access: string) => void;
  reject: (err: unknown) => void;
}> = [];

function flushQueue(error: unknown, access: string | null) {
  while (queue.length) {
    const item = queue.shift();
    if (!item) break;

    if (error) item.reject(error);
    else if (access) item.resolve(access);
  }
}

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const auth = useAuthStore();
  const access = auth.accessToken;

  if (access) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${access}`;
  }

  return config;
});

http.interceptors.response.use(
  (res) => res,
  async (err: AxiosError<ApiErrorResponse>) => {
    const status = err.response?.status;
    const original = err.config as RetryableRequestConfig | undefined;

    if (!original || status !== 401 || original._retry) {
      return Promise.reject(err);
    }

    const auth = useAuthStore();
    const refresh = auth.refreshToken;

    if (!refresh) {
      auth.clearAuth();
      return Promise.reject(err);
    }

    original._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        queue.push({
          resolve: (access: string) => {
            original.headers = original.headers ?? {};
            original.headers.Authorization = `Bearer ${access}`;
            resolve(http(original));
          },
          reject,
        });
      });
    }

    isRefreshing = true;

    try {
      // refresh endpoint (simplejwt)
      const refreshResp = await axios.post<RefreshResponse>(
        `${API_V1}/auth/token/refresh/`,
        { refresh },
        { headers: { "Content-Type": "application/json" }, timeout: 20000 }
      );

      const newAccess = refreshResp.data.access;

      auth.updateAccess(newAccess);
      http.defaults.headers.common.Authorization = `Bearer ${newAccess}`;

      flushQueue(null, newAccess);

      original.headers = original.headers ?? {};
      original.headers.Authorization = `Bearer ${newAccess}`;

      return http(original);
    } catch (refreshErr) {
      flushQueue(refreshErr, null);
      auth.clearAuth();
      return Promise.reject(refreshErr);
    } finally {
      isRefreshing = false;
    }
  }
);
