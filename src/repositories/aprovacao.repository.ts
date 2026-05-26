import { pool } from '../database/connection';

export const AprovacaoRepository = {
  async listar() {
    const { rows } = await pool.query(
      `SELECT *
       FROM aprovacao
       ORDER BY solicitado_em DESC`,
    );
    return rows;
  },

  async buscarPorId(id: number) {
    const { rows } = await pool.query('SELECT * FROM aprovacao WHERE id = $1', [id]);
    return rows[0] ?? { id, status: 'nao_encontrado' };
  },

  async decidir(id: number, dados: { status: string; justificativa?: string; decisor_id: number | null }) {
    const { rows } = await pool.query(
      `UPDATE aprovacao
       SET status = $1, justificativa = $2, decisor_id = $3, decidido_em = NOW()
       WHERE id = $4
       RETURNING *`,
      [dados.status, dados.justificativa ?? null, dados.decisor_id, id],
    );
    return rows[0] ?? { id, ...dados, decidido_em: new Date() };
  },
};
