export interface atualizaproducao {
	id: number;
  quantidade: number;
  status: string;
  observacao: string;
  created_at: Date;
  updated_at?: Date;
}

export type NovaAtualizadados = Omit<atualizaproducao, 'id' | 'created_at' | 'updated_at'>;
export type AtualizadadosAtualizar = Partial<Omit<atualizaproducao, 'id' | 'created_at'>>;
