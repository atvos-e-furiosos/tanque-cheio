jest.mock('../repositories/userRepository', () => ({
  findUserById: jest.fn(),
}));

import { findUserById } from '../repositories/userRepository';
import { getUserById } from './userService';
import { NotFoundError } from '../errors/AppError';

const mockedFind = findUserById as jest.Mock;

describe('userService.getUserById', () => {
  it('caminho feliz — devolve o user quando o repository acha', async () => {
    mockedFind.mockResolvedValueOnce({ id: 1, name: 'Bruno', email: 'b@inteli.br' });
    const user = await getUserById(1);
    expect(user).toEqual({ id: 1, name: 'Bruno', email: 'b@inteli.br' });
  });

  it('caminho infeliz — lança NotFoundError quando repository devolve null', async () => {
    mockedFind.mockResolvedValueOnce(null);
    await expect(getUserById(999)).rejects.toThrow(NotFoundError);
  });
});
