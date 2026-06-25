import { pool } from '../config/connection';

export interface FiltrosHistorico {
  tipo?: string;
}

export const HistoricoRepository = {
  async listarComFiltros(filtros: FiltrosHistorico) {
    // Query ajustada com as colunas reais da sua tabela no Supabase
    let queryText = `
      SELECT 
        id, 
        auditoria_id,
        entidade_tipo AS tipo, -- Mapeia entidade_tipo para a propriedade 'tipo' que o Service espera
        entidade_id,
        descricao_resumida AS descricao, -- Mapeia descricao_resumida para 'descricao'
        criado_em
      FROM "historico_alteracao"
    `;
    const queryParams: any[] = [];

    // Se houver filtro por tipo selecionado na tela
    if (filtros.tipo && filtros.tipo !== 'Todos') {
      queryParams.push(filtros.tipo);
      queryText += ` WHERE entidade_tipo = $1`;
    }

    queryText += ` ORDER BY criado_em DESC`;

    const { rows } = await pool.query(queryText, queryParams);
    return rows;
  }
};