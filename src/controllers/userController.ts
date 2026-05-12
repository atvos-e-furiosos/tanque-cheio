import { Request, Response, NextFunction } from 'express';
import { getUserById } from '../services/userService';
import { ValidationError } from '../errors/AppError';

// Controller — só amarra HTTP ao service. Sem regra de negócio aqui.
export const getUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      throw new ValidationError('id deve ser um inteiro positivo');
    }
    const user = await getUserById(id);
    return res.status(200).json(user);
  } catch (err) {
    return next(err);
  }
};
