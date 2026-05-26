import { pool } from '../config/database';

export interface Parceiro {
  id: number;
  nome: string;
  cpf: string;
  cnpj: string;
  telefone: string;
  email: string;
  cidade: string;
  estado: string;
  unidade: string;
  fazenda: string;
  area_contratada: number;
  area_potencial: number;
  modelidade_contrato: string;
  top15: boolean;
  relevancia_area: number;
  acesso_portal: boolean;
  nome_portal: string;
  data_nascimento: Date;
  observacoes: string;
  status: string;
  responsavel_id: number;
  criado_por: number;
  criado_em: Date;
  atualizado_em: Date;
  deletado: boolean;
  deletado_em: Date;
  deletado_por: number;
}

export type NovoParceiro = Omit<Parceiro, 'id' | 'created_at'>;