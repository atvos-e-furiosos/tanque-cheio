import { pool } from '../config/database';

export interface Fornecedor{
  id: number;
  nome_empresa: string;
  sigla_empresa: string;
  cpf: string;
  cnpj: string;
  telefone: string;
  email: string;
  cidade: string;
  estado: string;
  unidade: string;
  instancia: string;
  embaixador_unidade: string;
  nome_contrato: string;
  bp: string;
  codigo_fornecedor: string;
  data_nascimento: Date;
  modalidade_contrato: string;
  meta_acordada: number;
  volume_fornecimento: number;
  status: string;
  responsavel_id: number;
  criado_por: number;
  criado_em: Date;
  atualizado_em: Date;
  deletado: boolean;
  deletado_em: Date;
  deletado_por: number;
}


export type NovoFornecedor = Omit<Fornecedor, 'id' | 'created_at'>;