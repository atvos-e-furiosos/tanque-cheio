export interface Fornecedor {
  id: string;
  nome: string;
  cnpj: string;
  email: string;
  telefone: string | null;
  endereco: string | null;
  created_at: Date;
}


export type CreateFornecedorInput = Omit<Fornecedor, 'id' | 'created_at'>;


export interface CreateFornecedorRequest {
  nome?: unknown;
  cnpj?: unknown;
  email?: unknown;
  telefone?: unknown;
  endereco?: unknown;
  usuarioId?: unknown;
}


export interface PublicFornecedor {
  id: string;
  nome: string;
  cnpj: string;
  email: string;
  telefone: string | null;
  endereco: string | null;
  created_at: Date;
}

