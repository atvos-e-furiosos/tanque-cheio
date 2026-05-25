import { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/AppError';

export function errorHandler(
  error: Error,
  _request: Request,
  response: Response,
  _next: NextFunction,
): void {
  if (error instanceof AppError) {
    if (error.code === 'APP_ERROR') {
      response.status(error.statusCode).json({
        error: error.message,
      });
      return;
    }

    response.status(error.statusCode).json({
      error: error.name,
      message: error.message,
      code: error.code,
    });
    return;
  }

  console.error('[Erro nao tratado]', error);

  response.status(500).json({
    error: 'InternalServerError',
    message: 'Erro interno do servidor',
  });
}
