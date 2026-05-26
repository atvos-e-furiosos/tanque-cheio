import { pool } from '../database/connection';

export const NotificacaoRepository = {
  async criar(dados: {
    destinatario_id: number;
    aprovacao_id: number | null;
    mensagem: string;
  }) {
    const { rows } = await pool.query(
      `INSERT INTO notificacao (destinatario_id, aprovacao_id, mensagem)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [dados.destinatario_id, dados.aprovacao_id, dados.mensagem],
    );

    return rows[0] ?? { id: 0, ...dados, lida: false };
  },
};
