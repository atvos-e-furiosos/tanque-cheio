import { PoolLike, pool } from '../config/connection';
import { DecisaoAprovacao, Solicitacao } from './models/solicitacao';

type DatabaseClient = Awaited<ReturnType<PoolLike['connect']>>;
type Queryable = Pick<PoolLike, 'query'> | DatabaseClient;

export class AprovacaoRepository {
  constructor(private readonly connectionPool: PoolLike = pool) {}

  async criarSolicitacao(dados: {
    titulo: string;
    descricao: string;
    dados_alteracao: Record<string, unknown>;
  }): Promise<Solicitacao> {
    const result = await this.connectionPool.query<Solicitacao>(
      `
        INSERT INTO solicitacoes (titulo, descricao, status, dados_alteracao)
        VALUES ($1, $2, 'PENDENTE', $3)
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
      [dados.titulo, dados.descricao, dados.dados_alteracao],
    );

    return result.rows[0];
  }

  async findAll(): Promise<Solicitacao[]> {
    const result = await this.connectionPool.query<Solicitacao>(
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
        ORDER BY criado_em DESC, id DESC
      `,
    );

    return result.rows;
  }

  async findById(id: number, client?: DatabaseClient): Promise<Solicitacao | null> {
    const database = (client ?? this.connectionPool) as Queryable;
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
    client?: DatabaseClient,
  ): Promise<Solicitacao> {
    const database = (client ?? this.connectionPool) as Queryable;
    const status = decisao === 'APROVAR' ? 'APROVADA' : 'REJEITADA';

    const result = await database.query<Solicitacao>(
      `
        UPDATE solicitacoes
        SET
          status = $1::varchar,
          aprovador_id = $2,
          justificativa = $3,
          alteracoes_aplicadas = CASE
            WHEN $1::varchar = 'APROVADA' THEN dados_alteracao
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

  async withTransaction<T>(callback: (client: DatabaseClient) => Promise<T>): Promise<T> {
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
