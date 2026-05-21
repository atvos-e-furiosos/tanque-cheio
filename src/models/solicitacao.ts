export type StatusSolicitacao = 'PENDENTE' | 'APROVADA' | 'REJEITADA';
export type DecisaoAprovacao = 'APROVAR' | 'REJEITAR';

export interface Solicitacao {
  id: number;
  titulo: string;
  descricao: string | null;
  status: StatusSolicitacao;
  dados_alteracao: Record<string, unknown> | null;
  alteracoes_aplicadas: Record<string, unknown> | null;
  justificativa: string | null;
  aprovador_id: number | null;
  decidido_em: Date | null;
  criado_em: Date;
  atualizado_em: Date;
}

export interface ProcessarAprovacaoInput {
  decisao: DecisaoAprovacao;
  justificativa?: string;
  aprovadorId: number;
  perfilUsuario: string;
}
