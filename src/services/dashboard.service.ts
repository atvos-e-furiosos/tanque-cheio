import {
  DashboardFilters,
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

  async obterOpcoesFiltro(usuario: DashboardUsuario) {
    this.validarPermissao(usuario);
    return this.repo.buscarOpcoesFiltro();
  }

  async visualizarKpis(usuario: DashboardUsuario, filtros: DashboardFilters = {}): Promise<DashboardKpisDTO> {
    this.validarPermissao(usuario);

    void registrarAcesso(new Date(), usuario, 'dashboard-kpis').catch(() => undefined);

    const kpisRawData = await this.repo.buscarFornecedoresAtivos(filtros);
    return this.calcularKpis(kpisRawData);
  }

  validarPermissao(usuario: DashboardUsuario): void {
    const perfisAutorizados = ['admin', 'gerente', 'coordenador'];

    if (!perfisAutorizados.includes(usuario.perfil.toLowerCase())) {
      throw new PermissionError();
    }
  }

  calcularKpis(kpisRawData: FornecedorDashboardRaw[]): DashboardKpisDTO {
    const valores = kpisRawData.map((entidade) => Number(entidade.valor_contrato));
    const valorTotalContratos = valores.reduce((total, valor) => total + valor, 0);

    const volumes = kpisRawData.map((entidade) => Number(entidade.volume_realizado));
    const volumeTotalRealizado = volumes.reduce((total, vol) => total + vol, 0);

    const potenciais = kpisRawData.map((entidade) => Number(entidade.area_potencial));
    const areaPotencialTotal = potenciais.reduce((total, area) => total + area, 0);

    const parceirosDigitais = kpisRawData.filter(e => e.tipo_entidade === 'parceiro' && e.acesso_portal).length;
    const parceirosTop15 = kpisRawData.filter(e => e.tipo_entidade === 'parceiro' && e.top15).length;
    
    const totalEntidades = kpisRawData.length;
    const totalFornecedores = kpisRawData.filter(e => e.tipo_entidade === 'fornecedor').length;
    const totalParceiros = kpisRawData.filter(e => e.tipo_entidade === 'parceiro').length;
    
    const categorias = new Set(kpisRawData.map((entidade) => entidade.categoria));

    const ticketMedioContrato = totalEntidades === 0 ? 0 : valorTotalContratos / totalEntidades;
    
    const isTicketCritico = totalEntidades > 0 && ticketMedioContrato < 5000;
    const isVolumeCritico = totalFornecedores > 0 && volumeTotalRealizado < valorTotalContratos * 0.7;

    return {
      totalFornecedores,
      totalParceiros,
      totalEntidades,
      totalCategorias: categorias.size,
      valorTotalContratos,
      volumeTotalRealizado,
      areaPotencialTotal,
      parceirosDigitais,
      parceirosTop15,
      ticketMedioContrato,
      isTicketCritico,
      isVolumeCritico
    };
  }
}
