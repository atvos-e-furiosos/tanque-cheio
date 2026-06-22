import { pool } from '../config/connection';
import { FornecedorDashboardRaw } from './models/dashboard.model';

export class DashboardRepository {
  async buscarFornecedoresAtivos(): Promise<FornecedorDashboardRaw[]> {
    const result = await pool.query<FornecedorDashboardRaw>(`
      SELECT
        id,
        COALESCE(nome, nome_empresa, '') AS nome,
        COALESCE(modalidade_contrato, 'Sem categoria') AS categoria,
        COALESCE(meta_acordada, 0) AS valor_contrato,
        (status <> 'inativo') AS ativo,
        deletado AS excluido
      FROM fornecedores
      WHERE status <> 'inativo' AND deletado = false;
    `);

    return result.rows;
  }
}
