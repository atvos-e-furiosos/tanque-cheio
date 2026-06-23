export interface DashboardUsuario {
  id: string;
  nome: string;
  perfil: string;
}

export interface DashboardFilters {
  tipo?: string;
  unidade?: string;
  responsavel_id?: string;
  dataInicio?: string;
  dataFim?: string;
}

export interface FornecedorDashboardRaw {
  id: number;
  tipo_entidade: string;
  nome: string;
  categoria: string;
  valor_contrato: number | string;
  volume_realizado: number | string;
  area_potencial: number | string;
  acesso_portal: boolean;
  top15: boolean;
  ativo: boolean;
  excluido: boolean;
}

export interface DashboardKpisDTO {
  totalFornecedores: number;
  totalParceiros: number;
  totalEntidades: number;
  totalCategorias: number;
  valorTotalContratos: number;
  volumeTotalRealizado: number;
  areaPotencialTotal: number;
  parceirosDigitais: number;
  parceirosTop15: number;
  ticketMedioContrato: number;
  isTicketCritico: boolean;
  isVolumeCritico: boolean;
}
