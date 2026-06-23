import { pool } from '../config/connection';
import { DashboardFilters, FornecedorDashboardRaw } from './models/dashboard.model';

export class DashboardRepository {
  async buscarFornecedoresAtivos(filtros?: DashboardFilters): Promise<FornecedorDashboardRaw[]> {
    const values: any[] = [];
    let paramsIdx = 1;

    const filtersSql = [];
    if (filtros?.tipo && filtros.tipo !== 'ambos') {
      filtersSql.push(`e.tipo_entidade = $${paramsIdx++}`);
      values.push(filtros.tipo);
    }
    if (filtros?.unidade) {
      filtersSql.push(`e.unidade = $${paramsIdx++}`);
      values.push(filtros.unidade);
    }
    if (filtros?.responsavel_id) {
      filtersSql.push(`e.responsavel_id = $${paramsIdx++}`);
      values.push(Number(filtros.responsavel_id));
    }
    if (filtros?.dataInicio) {
      filtersSql.push(`e.criado_em >= $${paramsIdx++}`);
      values.push(filtros.dataInicio);
    }
    if (filtros?.dataFim) {
      filtersSql.push(`e.criado_em <= $${paramsIdx++}`);
      values.push(filtros.dataFim + ' 23:59:59');
    }

    const whereClause = filtersSql.length > 0 ? `WHERE ` + filtersSql.join(' AND ') : '';

    const query = `
      WITH entidades AS (
        SELECT
          id,
          'fornecedor' AS tipo_entidade,
          COALESCE(nome, nome_empresa, '') AS nome,
          COALESCE(modalidade_contrato, 'Sem categoria') AS categoria,
          COALESCE(meta_acordada, 0) AS valor_contrato,
          (status <> 'inativo') AS ativo,
          deletado AS excluido,
          unidade,
          responsavel_id,
          criado_em
        FROM fornecedores
        WHERE status <> 'inativo' AND deletado = false
        UNION ALL
        SELECT
          id,
          'parceiro' AS tipo_entidade,
          nome,
          COALESCE(modalidade_contrato, 'Sem categoria') AS categoria,
          COALESCE(area_contratada, 0) AS valor_contrato,
          (status <> 'inativo') AS ativo,
          deletado AS excluido,
          unidade,
          responsavel_id,
          criado_em
        FROM parceiro
        WHERE status <> 'inativo' AND deletado = false
      )
      SELECT
        id,
        tipo_entidade,
        nome,
        categoria,
        valor_contrato,
        ativo,
        excluido
      FROM entidades e
      ${whereClause};
    `;

    const result = await pool.query<FornecedorDashboardRaw>(query, values);

    return result.rows;
  }
}
