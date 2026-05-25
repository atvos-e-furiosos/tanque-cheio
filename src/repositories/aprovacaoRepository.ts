import { Pool, PoolClient } from 'pg';
import { pool } from '../config/database';
import { DecisaoAprovacao, Solicitacao } from '../models/solicitacao';

export class AprovacaoRepository {
  constructor(private readonly connectionPool: Pool = pool) {}

  async findById(id: number, client?: PoolClient): Promise<Solicitacao | null> {
    const database = client ?? this.connectionPool;
    const result = await database.query<Solicitacao>(
      `
        SELECT
          id,
          titulo,
          descricao,
          status,
          dados_alteracao,
          alteracoes_aplicadas,
          justificativa,
          aprovador_id,
          decidido_em,
          criado_em,
          atualizado_em
        FROM solicitacoes
        WHERE id = $1
      `,
      [id],
    );

    return result.rows[0] ?? null;
  }

  async processar(
    id: number,
    decisao: DecisaoAprovacao,
    aprovadorId: number,
    justificativa?: string,
    client?: PoolClient,
  ): Promise<Solicitacao> {
    const database = client ?? this.connectionPool;
    const status = decisao === 'APROVAR' ? 'APROVADA' : 'REJEITADA';

    const result = await database.query<Solicitacao>(
      `
        UPDATE solicitacoes
        SET
          status = $1,
          aprovador_id = $2,
          justificativa = $3,
          alteracoes_aplicadas = CASE
            WHEN $1 = 'APROVADA' THEN dados_alteracao
            ELSE alteracoes_aplicadas
          END,
          decidido_em = NOW(),
          atualizado_em = NOW()
        WHERE id = $4
        RETURNING
          id,
          titulo,
          descricao,
          status,
          dados_alteracao,
          alteracoes_aplicadas,
          justificativa,
          aprovador_id,
          decidido_em,
          criado_em,
          atualizado_em
      `,
      [status, aprovadorId, justificativa ?? null, id],
    );

    return result.rows[0];
  }

  async withTransaction<T>(callback: (client: PoolClient) => Promise<T>): Promise<T> {
    const client = await this.connectionPool.connect();

    try {
      await client.query('BEGIN');
      const result = await callback(client);
      await client.query('COMMIT');
      return result;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}
