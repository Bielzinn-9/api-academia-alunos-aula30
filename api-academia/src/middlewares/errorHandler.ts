import { Request, Response, NextFunction } from "express";
import { AppError, ValidationError } from "../errors";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (err instanceof ValidationError) {
    res.status(400).json({
      sucesso: false,
      mensagem: err.message,
      erros: err.erros
    });

    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      sucesso: false,
      mensagem: err.message
    });

    return;
  }

  console.error(err);

  res.status(500).json({
    sucesso: false,
    mensagem: "Erro interno do servidor"
  });
};