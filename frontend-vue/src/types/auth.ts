import type { User } from "@/types/user";

export type JwtTokens = {
  refresh: string;
  access: string;
};

export type AuthSuccessResponse = {
  message: string;
  user: User;
  tokens: JwtTokens;
};

export type LoginRequestBody = {
  email: string;
  password: string;
};

export type GoogleLoginRequestBody = {
  token: string;
};

export type LogoutRequestBody = {
  refresh: string;
};

export type LogoutSuccessResponse = {
  message: string;
};
