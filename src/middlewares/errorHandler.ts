import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

// Middleware Express de 4 args = handler de erro
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error('[unexpected]', err);
  return res.status(500).json({ error: 'Erro interno do servidor' });
};
