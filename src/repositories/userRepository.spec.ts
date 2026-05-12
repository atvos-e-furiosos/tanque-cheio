// Mocka o pool ANTES de importar o módulo sob teste
jest.mock('../config/database', () => ({
  pool: { query: jest.fn() },
}));

import { pool } from '../config/database';
import { findUserById } from './userRepository';

const mockedQuery = pool.query as jest.Mock;

describe('userRepository.findUserById', () => {
  it('usa query parametrizada com $1 e o id recebido', async () => {
    // Arrange
    mockedQuery.mockResolvedValueOnce({ rows: [{ id: 1, name: 'Bruno', email: 'b@inteli.br' }] });

    // Act
    const user = await findUserById(1);

    // Assert — query parametrizada + pool chamado com o id correto
    expect(mockedQuery).toHaveBeenCalledWith(
      'SELECT id, name, email FROM users WHERE id = $1',
      [1]
    );
    expect(user).toEqual({ id: 1, name: 'Bruno', email: 'b@inteli.br' });
  });

  it('retorna null quando não há linhas', async () => {
    mockedQuery.mockResolvedValueOnce({ rows: [] });
    const user = await findUserById(999);
    expect(user).toBeNull();
  });
});
