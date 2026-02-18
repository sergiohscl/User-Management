import { defineStore } from "pinia";
import type { JwtTokens } from "@/types/auth";
import type { User } from "@/types/user";

const TOKENS_KEY = "auth_tokens";
const USER_KEY = "auth_user";

function readJson<T>(key: string): T | null {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    tokens: readJson<JwtTokens>(TOKENS_KEY),
    user: readJson<User>(USER_KEY),
  }),

  getters: {
    accessToken: (s): string | null => (s.tokens ? s.tokens.access : null),
    refreshToken: (s): string | null => (s.tokens ? s.tokens.refresh : null),
    isAuthenticated: (s): boolean => Boolean(s.tokens && s.tokens.access),
  },

  actions: {
    setAuth(payload: { tokens: JwtTokens; user: User }) {
      this.tokens = payload.tokens;
      this.user = payload.user;
      localStorage.setItem(TOKENS_KEY, JSON.stringify(payload.tokens));
      localStorage.setItem(USER_KEY, JSON.stringify(payload.user));
    },

    updateAccess(access: string) {
      if (!this.tokens) return;
      this.tokens = { ...this.tokens, access };
      localStorage.setItem(TOKENS_KEY, JSON.stringify(this.tokens));
    },

    clearAuth() {
      this.tokens = null;
      this.user = null;
      localStorage.removeItem(TOKENS_KEY);
      localStorage.removeItem(USER_KEY);
    },

    logout() {
      this.clearAuth();
    },
  },
});
