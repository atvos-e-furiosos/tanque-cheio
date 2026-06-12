import { ValidationError } from '../helpers/app.error';
import { NotificacaoRepository } from '../repositories/notificacao.repository';

function extrairDestinatarioId(body: Record<string, unknown>): number {
  const destinatarioId = Number(body.destinatarioId ?? body.destinatario_id);

  if (!Number.isInteger(destinatarioId) || destinatarioId <= 0) {
    throw new ValidationError('destinatarioId inválido');
  }

  return destinatarioId;
}

function extrairMensagem(body: Record<string, unknown>): string {
  const mensagem = String(body.mensagem ?? body.titulo ?? '').trim();

  if (!mensagem) {
    throw new ValidationError('mensagem é obrigatória');
  }

  return mensagem;
}

function extrairAprovacaoId(body: Record<string, unknown>): number | null {
  const aprovacaoId = body.aprovacaoId ?? body.aprovacao_id;
  return aprovacaoId ? Number(aprovacaoId) : null;
}

export const NotificacaoService = {
  async criar(body: Record<string, unknown>) {
    const destinatarioId = extrairDestinatarioId(body);
    const mensagem = extrairMensagem(body);
    const aprovacaoId = extrairAprovacaoId(body);

    return NotificacaoRepository.criar({
      destinatario_id: destinatarioId,
      aprovacao_id: aprovacaoId,
      mensagem,
    });
  },
};
