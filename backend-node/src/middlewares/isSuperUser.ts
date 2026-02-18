import type { RequestHandler } from "express";
import { AppError } from "../shared/errors/AppError.js";

export const isSuperUser: RequestHandler = (req, _res, next) => {
  if (!req.user?.isSuperUser) {
    return next(
      new AppError(
        "Apenas super usuários podem acessar este recurso.",
        403
      )
    );
  }

  return next();
};
