import bcrypt from "bcrypt";
import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../../../config/env.js";
import crypto from "crypto";
import { OAuth2Client } from "google-auth-library";
import { prisma } from "../../../lib/prisma.js";
import { AppError } from "../../../shared/errors/AppError.js";
import type { IUser } from "../models/interfaces/user.model.js";
import type { ITokens } from "../models/interfaces/token.model.js";
import type {
  IGoogleAuthResponse,
  ILoginResponse,
  IRegisterResponse,
  ILogoutResponse,
} from "../models/interfaces/auth.model.js";

const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);

function parseExpiresInToDate(expiresIn: string): Date {
  const m = expiresIn.match(/^(\d+)([smhd])$/);
  if (!m) return new Date(Date.now() + 24 * 60 * 60 * 1000);
  const n = Number(m[1]);
  const unit = m[2];
  const mult =
    unit === "s"
      ? 1000
      : unit === "m"
      ? 60_000
      : unit === "h"
      ? 3_600_000
      : 86_400_000;
  return new Date(Date.now() + n * mult);
}

function mapUserToIUser(user: {
  id: number;
  username: string;
  email: string;
  avatarUrl: string | null;
  isSuperUser: boolean;
}): IUser {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    avatarUrl: user.avatarUrl,
    isSuperUser: user.isSuperUser,
  };
}

export class AccountsService {
  async registerAdminOnly(input: {
    username: string;
    email: string;
    password: string;
    avatarUrl?: string | null;
  }): Promise<IRegisterResponse> {
    const email = input.email.trim();

    const exists = await prisma.user.findFirst({ where: { email } });
    if (exists) throw new AppError("Este email já está registrado.", 400);

    const passwordHash = await bcrypt.hash(input.password, 10);

    const userDb = await prisma.user.create({
      data: {
        username: input.username,
        email,
        passwordHash,
        avatarUrl: input.avatarUrl ?? null,
      },
      select: { id: true, username: true, email: true, avatarUrl: true, isSuperUser: true },
    });

    const tokens = await this.issueTokens(userDb.id, userDb.isSuperUser);

    return {
      message: "Usuário registrado com sucesso!",
      user: mapUserToIUser(userDb),
      tokens,
    };
  }

  async login(email: string, password: string): Promise<ILoginResponse> {
    const userDb = await prisma.user.findUnique({ where: { email: email.trim() } });

    if (!userDb || !userDb.passwordHash) {
      throw new AppError("Credenciais inválidas.", 400);
    }

    const ok = await bcrypt.compare(password, userDb.passwordHash);
    if (!ok) throw new AppError("Credenciais inválidas.", 400);

    const safeUser: IUser = {
      id: userDb.id,
      username: userDb.username,
      email: userDb.email,
      avatarUrl: userDb.avatarUrl,
      isSuperUser: userDb.isSuperUser,
    };

    const tokens = await this.issueTokens(userDb.id, userDb.isSuperUser);

    return {
      message: "Login bem-sucedido!",
      user: safeUser,
      tokens,
    };
  }

  async logout(refreshToken: string): Promise<ILogoutResponse> {
    let payload: unknown;

    try {
      payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
    } catch {
      throw new AppError("Refresh token inválido.", 400);
    }

    const jti = (payload as { jti?: string })?.jti;
    if (!jti) throw new AppError("Refresh token inválido.", 400);

    await prisma.refreshToken.updateMany({
      where: { tokenJti: jti, revokedAt: null },
      data: { revokedAt: new Date() },
    });

    return { message: "Logout realizado com sucesso!" };
  }

  async googleAuth(googleIdToken: string): Promise<IGoogleAuthResponse> {
    const ticket = await googleClient.verifyIdToken({
      idToken: googleIdToken,
      audience: env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const email = payload?.email;

    if (!email) throw new AppError("Google não retornou email.", 400);

    const usernameDefault = email.split("@")[0];

    const userDb = await prisma.user.upsert({
      where: { email },
      update: {},
      create: { email, username: usernameDefault },
      select: { id: true, username: true, email: true, avatarUrl: true, isSuperUser: true },
    });

    const tokens = await this.issueTokens(userDb.id, userDb.isSuperUser);

    return {
      message: "Login com Google realizado com sucesso!",
      user: mapUserToIUser(userDb),
      tokens,
    };
  }

  async me(userId: number): Promise<IUser | null> {
    const userDb = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, username: true, email: true, avatarUrl: true, isSuperUser: true },
    });

    return userDb ? mapUserToIUser(userDb) : null;
  }

  async listUsers(): Promise<Array<IUser & { createdAt?: string }>> {
    const users = await prisma.user.findMany({
      orderBy: { id: "desc" },
      select: { id: true, username: true, email: true, avatarUrl: true, isSuperUser: true, createdAt: true },
    });

    return users.map((u) => ({
      ...mapUserToIUser(u),
      createdAt: u.createdAt.toISOString(),
    }));
  }

  async getUser(id: number): Promise<IUser & { createdAt?: string }> {
    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, username: true, email: true, avatarUrl: true, isSuperUser: true, createdAt: true },
    });

    if (!user) throw new AppError("Usuário não encontrado.", 404);

    return {
      ...mapUserToIUser(user),
      createdAt: user.createdAt.toISOString(),
    };
  }

  async deleteUser(id: number): Promise<void> {
    try {
      await prisma.user.delete({ where: { id } });
    } catch {
      throw new AppError("Usuário não encontrado.", 404);
    }
  }

  private async issueTokens(userId: number, isSuperUser: boolean): Promise<ITokens> {
    const access = jwt.sign(
      { userId, isSuperUser },
      env.JWT_ACCESS_SECRET,
      { expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"] }
    );

    const jti = crypto.randomUUID();

    const refresh = jwt.sign(
      { userId, jti },
      env.JWT_REFRESH_SECRET,
      { expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"] }
    );

    const expiresAt = parseExpiresInToDate(env.JWT_REFRESH_EXPIRES_IN);

    await prisma.refreshToken.create({
      data: { tokenJti: jti, userId, expiresAt },
    });

    return { refresh, access };
  }
}
