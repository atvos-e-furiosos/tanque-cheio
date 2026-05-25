export interface Contrato {
  id: number;
  fornecedor_id: number;
  descricao: string;
  valor: number;
  data_inicio: string;
  data_fim: string;
  excluido: boolean;
  created_at: Date;
}

export type NovoContrato = Omit<Contrato, 'id' | 'excluido' | 'created_at'>;
export type AtualizarContrato = Partial<NovoContrato>;
