import { pool } from '../database/connection';
import { FornecedorDashboardRaw } from '../models/dashboard.model';

export class DashboardRepository {
  async buscarFornecedoresAtivos(): Promise<FornecedorDashboardRaw[]> {
    const result = await pool.query<FornecedorDashboardRaw>(`
      SELECT id, nome, categoria, valor_contrato, ativo, excluido
      FROM fornecedores
      WHERE ativo = true AND excluido = false;
    `);

    return result.rows;
  }
}
