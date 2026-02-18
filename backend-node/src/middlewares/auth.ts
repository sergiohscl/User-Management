import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../shared/errors/AppError.js";
import type { IRequestUser } from "../modules/accounts/models/interfaces/request-user.model.js";

declare global {
  namespace Express {
    interface Request {
      user?: IRequestUser;
    }
  }
}

function isValidJwtPayload(payload: unknown): payload is IRequestUser {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "userId" in payload &&
    "isSuperUser" in payload
  );
}

export const auth: RequestHandler = (req, _res, next) => {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return next(new AppError("Não autenticado.", 401));
  }

  const token = header.slice(7);

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);

    if (!isValidJwtPayload(payload)) {
      return next(new AppError("Token inválido.", 401));
    }

    req.user = payload;
    return next();
  } catch {
    return next(new AppError("Token inválido ou expirado.", 401));
  }
};
