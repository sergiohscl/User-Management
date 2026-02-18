import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../shared/errors/AppError.js";
import { IApiError } from "../shared/errors/ApiErro.js";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  // Zod validation error
  if (err instanceof ZodError) {
    const response: IApiError = {
      detail: "Erro de validação.",
      errors: err.flatten(),
      statusCode: 400,
    };

    return res.status(400).json(response);
  }

   // AppError (nossos erros do sistema)
  if (err instanceof AppError) {
    const response: IApiError = {
      detail: err.message,
      statusCode: err.status,
      ...(err.errors ? { errors: err.errors } : {}),
    };

    return res.status(err.status).json(response);
  }

  // Erro desconhecido
  const response: IApiError = {
    detail: "Erro interno.",
    statusCode: 500,
  };

  return res.status(500).json(response);
}