export interface DashboardUsuario {
  id: string;
  nome: string;
  perfil: string;
}

export interface FornecedorDashboardRaw {
  id: number;
  nome: string;
  categoria: string;
  valor_contrato: number | string;
  ativo: boolean;
  excluido: boolean;
}

export interface DashboardKpisDTO {
  totalFornecedores: number;
  totalCategorias: number;
  valorTotalContratos: number;
  ticketMedioContrato: number;
}
