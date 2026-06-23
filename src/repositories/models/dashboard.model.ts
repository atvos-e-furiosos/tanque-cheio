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
  ativo: boolean;
  excluido: boolean;
}

export interface DashboardKpisDTO {
  totalFornecedores: number;
  totalParceiros: number;
  totalEntidades: number;
  totalCategorias: number;
  valorTotalContratos: number;
  ticketMedioContrato: number;
  isTicketCritico: boolean;
  isVolumeCritico: boolean;
}
