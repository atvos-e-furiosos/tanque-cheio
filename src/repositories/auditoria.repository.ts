import { pool } from '../database/connection';

export const AuditoriaRepository = {
  async listar() {
    const { rows } = await pool.query(
      `SELECT *
       FROM auditoria
       ORDER BY criado_em DESC
       LIMIT 100`,
    );

    return rows;
  },
};
