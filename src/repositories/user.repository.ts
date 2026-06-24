import { pool } from '../config/connection';

export type UserRecord = {
  id: number;
  nome: string;
  email: string;
  senha_hash: string;
  perfil: string;
  status: string;
};

export class UserRepository {
  async findByEmail(email: string): Promise<UserRecord | null> {
    const result = await pool.query<UserRecord>(
      `SELECT id, nome, email, senha_hash, perfil, status
       FROM usuario
       WHERE email = $1
       LIMIT 1`,
      [email]
    );

    return result.rows[0] ?? null;
  }

  async cadastrar(nome: string, email: string, senhaHash: string, perfil: string, status: string): Promise<UserRecord> {
    const result = await pool.query<UserRecord>(
      `INSERT INTO usuario (nome, email, senha_hash, perfil, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, nome, email, senha_hash, perfil, status`,
      [nome, email, senhaHash, perfil, status]
    );
    return result.rows[0];
  }

  async atualizarStatus(id: number, status: string): Promise<UserRecord | null> {
    const result = await pool.query<UserRecord>(
      `UPDATE usuario SET status = $1
       WHERE id = $2
       RETURNING id, nome, email, senha_hash, perfil, status`,
      [status, id]
    );
    return result.rows[0] ?? null;
  }

  async listarPorPerfis(perfis: string[]): Promise<UserRecord[]> {
    if (perfis.length === 0) {
      return [];
    }

    const result = await pool.query<UserRecord>(
      `SELECT id, nome, email, senha_hash, perfil, status
       FROM usuario
       WHERE LOWER(perfil) = ANY($1)
         AND status = 'ativo'`,
      [perfis.map((perfil) => perfil.toLowerCase())],
    );

    return result.rows;
  }
}
