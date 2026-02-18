import type { RequestHandler } from "express";
import { AccountsService } from "../services/accounts.service.js";
import {
  googleSchema,
  loginSchema,
  logoutSchema,
  registerSchema,
} from "../validators/accounts.validators.js";

import type { z } from "zod";
import type {
  ILoginResponse,
  IRegisterResponse,
  ILogoutResponse,
  IGoogleAuthResponse,
} from "../models/interfaces/auth.model.js";
import type { IUser } from "../models/interfaces/user.model.js";

type RegisterBody = z.infer<typeof registerSchema>;
type LoginBody = z.infer<typeof loginSchema>;
type LogoutBody = z.infer<typeof logoutSchema>;
type GoogleBody = z.infer<typeof googleSchema>;

type IdParams = { id: string };

const service = new AccountsService();

export class AccountsController {
  register: RequestHandler<{}, IRegisterResponse, RegisterBody> = async (req, res) => {
    const data = registerSchema.parse(req.body);

    const avatarUrl = req.file ? `/uploads/avatars/${req.file.filename}` : null;

    const result = await service.registerAdminOnly({
      username: data.username,
      email: data.email.trim(),
      password: data.password,
      avatarUrl,
    });

    return res.status(201).json({
      message: "Usuário registrado com sucesso!",
      user: result.user,
      tokens: result.tokens,
    });
  };

  login: RequestHandler<{}, ILoginResponse, LoginBody> = async (req, res) => {
    const data = loginSchema.parse(req.body);
    const result = await service.login(data.email.trim(), data.password);

    return res.status(200).json({
      message: "Login bem-sucedido!",
      user: result.user,
      tokens: result.tokens,
    });
  };

  logout: RequestHandler<{}, ILogoutResponse, LogoutBody> = async (req, res) => {
    const data = logoutSchema.parse(req.body);
    const result = await service.logout(data.refresh);
    return res.status(200).json(result);
  };

  googleAuth: RequestHandler<{}, IGoogleAuthResponse, GoogleBody> = async (req, res) => {
    const data = googleSchema.parse(req.body);
    const result = await service.googleAuth(data.token);
    return res.status(200).json(result);
  };

  me: RequestHandler<{}, IUser | null> = async (req, res) => {
    const userId = req.user?.userId;
    if (!userId) return res.status(401).json(null);

    const user = await service.me(userId);
    return res.status(200).json(user);
  };

  listUsers: RequestHandler<{}, Array<IUser & { createdAt?: string }>> = async (_req, res) => {
    const users = await service.listUsers();
    return res.status(200).json(users);
  };

  getUser: RequestHandler<IdParams, IUser & { createdAt?: string }> = async (req, res) => {
    const id = Number(req.params.id);
    const user = await service.getUser(id);
    return res.status(200).json(user);
  };

  deleteUser: RequestHandler<IdParams, void> = async (req, res) => {
    const id = Number(req.params.id);
    await service.deleteUser(id);
    return res.status(204).send();
  };
}
