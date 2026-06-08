/* ============================================================================
 * REVISÃO DO PROFESSOR — Semana 8 (Afonso) — COMENTÁRIO DE REVISÃO, NÃO ALTERA O CÓDIGO
 * DIVERGÊNCIA QUE QUEBRA EM BANCO REAL:
 *  - As queries usam a tabela `usuario` (singular) com colunas
 *    nome / perfil / status. A migration cria `usuarios` (plural) com
 *    name / permissoes e NÃO tem `status`.
 *  - Só "passa" porque o pool de teste aceita USUARIO e USUARIOS. Contra o
 *    banco migrado de verdade, login e cadastro de usuário falham.
 *  - Para a ENTREGA DE SEXTA (login funcional ponta a ponta), alinhar
 *    repositório x migration: escolher um nome de tabela e um conjunto de
 *    colunas, e garantir que `npm run migrate` cria exatamente o que o código lê.
 * ========================================================================== */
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
}
