import { pool } from '../config/connection';
import { DashboardFilters, FornecedorDashboardRaw } from './models/dashboard.model';

export class DashboardRepository {
  async buscarOpcoesFiltro(): Promise<{ estados: string[]; fazendas: string[] }> {
    const estadosResult = await pool.query<{ estado: string }>(`
      SELECT DISTINCT estado FROM fornecedores WHERE estado IS NOT NULL AND estado <> '' AND status <> 'inativo' AND deletado = false
      UNION
      SELECT DISTINCT estado FROM parceiro WHERE estado IS NOT NULL AND estado <> '' AND status <> 'inativo' AND deletado = false
      ORDER BY estado ASC
    `);

    const fazendasResult = await pool.query<{ fazenda: string }>(`
      SELECT DISTINCT fazenda FROM parceiro WHERE fazenda IS NOT NULL AND fazenda <> '' AND status <> 'inativo' AND deletado = false
      ORDER BY fazenda ASC
    `);

    return {
      estados: estadosResult.rows.map(r => r.estado),
      fazendas: fazendasResult.rows.map(r => r.fazenda)
    };
  }

  async buscarFornecedoresAtivos(filtros?: DashboardFilters): Promise<FornecedorDashboardRaw[]> {
    const values: any[] = [];
    let paramsIdx = 1;

    const filtersSql = [];
    if (filtros?.tipo && filtros.tipo !== 'ambos') {
      filtersSql.push(`e.tipo_entidade = $${paramsIdx++}`);
      values.push(filtros.tipo);
    }
    if (filtros?.estado) {
      filtersSql.push(`e.estado ILIKE $${paramsIdx++}`);
      values.push(`%${filtros.estado}%`);
    }
    if (filtros?.fazenda) {
      filtersSql.push(`e.fazenda ILIKE $${paramsIdx++}`);
      values.push(`%${filtros.fazenda}%`);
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
          estado,
          '' AS fazenda,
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
          estado,
          COALESCE(fazenda, '') AS fazenda,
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
