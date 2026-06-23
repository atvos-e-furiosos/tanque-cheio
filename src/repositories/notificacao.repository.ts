import { pool } from '../config/connection';

export type NotificacaoRecord = {
  id: number;
  destinatario_id: number;
  aprovacao_id: number | null;
  titulo: string;
  tipo: string;
  mensagem: string;
  lida: boolean;
  criado_em: Date;
  lida_em: Date | null;
  email_destinatario: string | null;
  email_status: string;
  email_enviado_em: Date | null;
};

export type DestinatarioNotificacao = {
  id: number;
  nome: string;
  email: string;
};

export const NotificacaoRepository = {
  async criar(dados: {
    destinatario_id: number;
    aprovacao_id: number | null;
    titulo: string;
    tipo: string;
    mensagem: string;
    email_destinatario: string | null;
    email_status: string;
  }) {
    const { rows } = await pool.query<NotificacaoRecord>(
      `INSERT INTO notificacao (
        destinatario_id,
        aprovacao_id,
        titulo,
        tipo,
        mensagem,
        email_destinatario,
        email_status
      )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        dados.destinatario_id,
        dados.aprovacao_id,
        dados.titulo,
        dados.tipo,
        dados.mensagem,
        dados.email_destinatario,
        dados.email_status,
      ],
    );

    return rows[0] ?? { id: 0, ...dados, lida: false };
  },

  async listarPorDestinatario(destinatarioId: number): Promise<NotificacaoRecord[]> {
    const { rows } = await pool.query<NotificacaoRecord>(
      `SELECT *
         FROM notificacao
        WHERE destinatario_id = $1
        ORDER BY criado_em DESC, id DESC`,
      [destinatarioId],
    );

    return rows;
  },

  async contarNaoLidas(destinatarioId: number): Promise<number> {
    const { rows } = await pool.query<{ total: number }>(
      `SELECT COUNT(*)::int AS total
         FROM notificacao
        WHERE destinatario_id = $1
          AND lida = false`,
      [destinatarioId],
    );

    return rows[0]?.total ?? 0;
  },

  async marcarComoLida(id: number, destinatarioId: number): Promise<NotificacaoRecord | null> {
    const { rows } = await pool.query<NotificacaoRecord>(
      `UPDATE notificacao
          SET lida = true,
              lida_em = COALESCE(lida_em, NOW())
        WHERE id = $1
          AND destinatario_id = $2
        RETURNING *`,
      [id, destinatarioId],
    );

    return rows[0] ?? null;
  },

  async marcarTodasComoLidas(destinatarioId: number): Promise<number> {
    const { rowCount } = await pool.query(
      `UPDATE notificacao
          SET lida = true,
              lida_em = COALESCE(lida_em, NOW())
        WHERE destinatario_id = $1
          AND lida = false`,
      [destinatarioId],
    );

    return rowCount ?? 0;
  },

  async buscarDestinatario(id: number): Promise<DestinatarioNotificacao | null> {
    const { rows } = await pool.query<DestinatarioNotificacao>(
      `SELECT id, nome, email
         FROM usuario
        WHERE id = $1
        LIMIT 1`,
      [id],
    );

    return rows[0] ?? null;
  },
};
