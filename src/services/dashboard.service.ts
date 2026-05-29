import {
  DashboardKpisDTO,
  DashboardUsuario,
  FornecedorDashboardRaw,
} from '../repositories/models/dashboard.model';
import { DashboardRepository } from '../repositories/dashboard.repository';
import { registrarAcesso } from './dashboard.access.logger.service';

export class PermissionError extends Error {
  constructor() {
    super('Usuario sem permissao para visualizar o dashboard');
    this.name = 'PermissionError';
  }
}

export class DashboardService {
  constructor(private readonly repo: DashboardRepository) {}

  async visualizarKpis(usuario: DashboardUsuario): Promise<DashboardKpisDTO> {
    this.validarPermissao(usuario);

    void registrarAcesso(new Date(), usuario, 'dashboard-kpis').catch((err) => {
      console.log('[SERVICE] Falha assincrona ao registrar acesso ao dashboard', err);
    });

    const kpisRawData = await this.repo.buscarFornecedoresAtivos();
    return this.calcularKpis(kpisRawData);
  }

  validarPermissao(usuario: DashboardUsuario): void {
    const perfisAutorizados = ['admin', 'gerente', 'coordenador'];

    if (!perfisAutorizados.includes(usuario.perfil.toLowerCase())) {
      throw new PermissionError();
    }
  }

  calcularKpis(kpisRawData: FornecedorDashboardRaw[]): DashboardKpisDTO {
    const valores = kpisRawData.map((fornecedor) => Number(fornecedor.valor_contrato));
    const valorTotalContratos = valores.reduce((total, valor) => total + valor, 0);
    const totalFornecedores = kpisRawData.length;
    const categorias = new Set(kpisRawData.map((fornecedor) => fornecedor.categoria));

    return {
      totalFornecedores,
      totalCategorias: categorias.size,
      valorTotalContratos,
      ticketMedioContrato: totalFornecedores === 0 ? 0 : valorTotalContratos / totalFornecedores,
    };
  }
}
