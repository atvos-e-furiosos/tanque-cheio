import { pool } from '../config/connection';

export const AuditoriaRepository = {
  async listar() {
    const { rows } = await pool.query(
      `SELECT
         id,
         usuario_id,
         tabela_afetada AS entidade,
         registro_id AS entidade_id,
         campo_alterado,
         valor_anterior,
         valor_novo,
         operacao AS acao,
         criado_em
       FROM auditoria
       ORDER BY criado_em DESC
       LIMIT 100`,
    );

    return rows;
  },
};
