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
          COALESCE(volume_fornecimento, 0) AS volume_realizado,
          0 AS area_potencial,
          FALSE AS acesso_portal,
          FALSE AS top15,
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
          0 AS volume_realizado,
          COALESCE(area_potencial, 0) AS area_potencial,
          COALESCE(acesso_portal, FALSE) AS acesso_portal,
          COALESCE(top15, FALSE) AS top15,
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
        volume_realizado,
        area_potencial,
        acesso_portal,
        top15,
        ativo,
        excluido
      FROM entidades e
      ${whereClause};
    `;

    const result = await pool.query<FornecedorDashboardRaw>(query, values);

    return result.rows;
  }
}
