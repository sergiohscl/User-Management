import type {
  AuthSuccessResponse,
  LoginRequestBody,
  LogoutRequestBody,
  LogoutSuccessResponse,
  GoogleLoginRequestBody,  
} from "@/types/auth";
import { http } from "./http";
import type { User } from "@/types/user";

export async function loginRequest(body: LoginRequestBody): Promise<AuthSuccessResponse> {
  const { data } = await http.post<AuthSuccessResponse>("/auth/login/", body);
  return data;
}

export async function meRequest(): Promise<User> {
  const { data } = await http.get<User>("/me/");
  return data;
}

export async function registerRequest(body: FormData): Promise<AuthSuccessResponse> {
  const { data } = await http.post<AuthSuccessResponse>("/auth/register/", body, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function googleLoginRequest(body: GoogleLoginRequestBody): Promise<AuthSuccessResponse> {
  const { data } = await http.post<AuthSuccessResponse>("/auth/google/", body);
  return data;
}

export async function logoutRequest(body: LogoutRequestBody): Promise<LogoutSuccessResponse> {
  const { data } = await http.post<LogoutSuccessResponse>("/auth/logout/", body);
  return data;
}
