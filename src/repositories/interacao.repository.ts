import { pool } from '../database/connection';

export const InteracaoRepository = {
  async criar(dados: {
    entidade_tipo: string;
    entidade_id: number;
    autor_id: number | null;
    tipo?: string;
    observacoes?: string;
    data_interacao?: string;
  }) {
    const { rows } = await pool.query(
      `INSERT INTO interacao
        (entidade_tipo, entidade_id, autor_id, data_interacao, tipo, observacoes)
       VALUES ($1, $2, $3, COALESCE($4::timestamp, NOW()), $5, $6)
       RETURNING *`,
      [
        dados.entidade_tipo,
        dados.entidade_id,
        dados.autor_id,
        dados.data_interacao ?? null,
        dados.tipo ?? null,
        dados.observacoes ?? null,
      ],
    );

    return rows[0] ?? { id: 0, ...dados };
  },

  async historico(entidadeId: number) {
    const { rows } = await pool.query(
      `SELECT *
       FROM interacao
       WHERE entidade_id = $1
       ORDER BY data_interacao DESC, criado_em DESC`,
      [entidadeId],
    );

    return rows;
  },
};
