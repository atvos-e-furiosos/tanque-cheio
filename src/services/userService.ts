import { findUserById } from '../repositories/userRepository';
import { NotFoundError } from '../errors/AppError';
import { User } from '../models/user';

// Service — regra de negócio. Decide o que fazer com a resposta do repository
export const getUserById = async (id: number): Promise<User> => {
  const user = await findUserById(id);
  if (!user) {
    throw new NotFoundError(`Usuário ${id} não encontrado`);
  }
  return user;
};
