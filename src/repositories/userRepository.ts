import { pool } from '../config/database';
import { User } from '../models/user';

// Repository — ÚNICO lugar onde a query SQL aparece
// Regra de ouro: sempre placeholder ($1), NUNCA concatenar string com input do usuário
export const findUserById = async (id: number): Promise<User | null> => {
  const result = await pool.query<User>(
    'SELECT id, name, email FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0] ?? null;
};
