import { pool } from '../database/connection';

export type UserRecord = {
  id: number;
  name: string;
  email: string;
  senha_hash: string;
  permissoes: string;
};

export class UserRepository {
  async findByEmail(email: string): Promise<UserRecord | null> {
    const result = await pool.query<UserRecord>(
      `SELECT id, name, email, senha_hash, permissoes
       FROM usuarios
       WHERE email = $1
       LIMIT 1`,
      [email]
    );

    return result.rows[0] ?? null;
  }
}
