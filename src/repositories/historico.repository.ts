import { pool } from '../config/connection';

export interface FiltrosHistorico {
  tipo?: string;
  entidadeTipo?: string;
  entidadeId?: number;
}

export const HistoricoRepository = {
  /**
   * Lista registros de historico_alteracao com filtros opcionais.
   * Faz JOIN com auditoria e usuario para obter dados do autor.
   */
  async buscarRecentes(limite: number = 10) {
    const { rows } = await pool.query(
      `SELECT
         ha.id,
         ha.entidade_tipo,
         ha.entidade_id,
         ha.descricao_resumida AS descricao,
         ha.criado_em,
         a.operacao            AS operacao_auditoria,
         u.nome                AS autor_nome,
         COALESCE(p.nome, f.nome, 'Sem nome') AS entidade_nome
       FROM historico_alteracao ha
       LEFT JOIN auditoria    a ON a.id  = ha.auditoria_id
       LEFT JOIN usuario      u ON u.id  = a.usuario_id
       LEFT JOIN parceiro     p ON ha.entidade_tipo = 'parceiro'     AND p.id = ha.entidade_id
       LEFT JOIN fornecedores f ON ha.entidade_tipo = 'fornecedores' AND f.id = ha.entidade_id
       ORDER BY ha.criado_em DESC
       LIMIT $1`,
      [limite],
    );
    return rows;
  },

  async listarComFiltros(filtros: FiltrosHistorico) {
    const queryParams: any[] = [];
    const conditions: string[] = [];

    if (filtros.entidadeTipo) {
      queryParams.push(filtros.entidadeTipo);
      conditions.push(`ha.entidade_tipo = $${queryParams.length}`);
    }

    if (filtros.entidadeId && filtros.entidadeId > 0) {
      queryParams.push(filtros.entidadeId);
      conditions.push(`ha.entidade_id = $${queryParams.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const queryText = `
      SELECT
        ha.id,
        ha.auditoria_id,
        ha.entidade_tipo  AS tipo,
        ha.entidade_id,
        ha.descricao_resumida AS descricao,
        ha.criado_em,
        a.valor_anterior,
        a.valor_novo,
        a.operacao        AS operacao_auditoria,
        u.nome            AS autor_nome,
        u.perfil          AS autor_perfil
      FROM historico_alteracao ha
      LEFT JOIN auditoria        a ON a.id = ha.auditoria_id
      LEFT JOIN usuario          u ON u.id = a.usuario_id
      ${whereClause}
      ORDER BY ha.criado_em DESC
    `;

    const { rows } = await pool.query(queryText, queryParams);
    return rows;
  }
};