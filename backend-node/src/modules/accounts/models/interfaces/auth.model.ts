import type { IUser } from "./user.model.js";
import type { ITokens } from "./token.model.js";

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ILoginResponse {
  message: string;
  user: IUser;
  tokens: ITokens;
}

export interface IRegisterRequest {
  username: string;
  email: string;
  password: string;
  password2: string;
  // avatar vem via multipart/form-data (multer), então não entra aqui
}

export interface IRegisterResponse {
  message: string;
  user: IUser;
  tokens: ITokens;
}

export interface ILogoutRequest {
  refresh: string;
}

export interface ILogoutResponse {
  message: string;
}

export interface IGoogleAuthRequest {
  token: string; // id_token do Google
}

export interface IGoogleAuthResponse {
  message: string;
  user: IUser;
  tokens: ITokens;
}
