import { ValidationError } from '../helpers/app.error';
import { NotificacaoRepository } from '../repositories/notificacao.repository';
import { NotificacaoEmailService } from './notificacao.email.service';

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

function extrairTitulo(body: Record<string, unknown>): string {
  const titulo = String(body.titulo ?? '').trim();
  return titulo || 'Nova notificacao';
}

function extrairTipo(body: Record<string, unknown>): string {
  const tipo = String(body.tipo ?? '').trim().toLowerCase();
  return tipo || 'geral';
}

function extrairAprovacaoId(body: Record<string, unknown>): number | null {
  const aprovacaoId = body.aprovacaoId ?? body.aprovacao_id;
  return aprovacaoId ? Number(aprovacaoId) : null;
}

export const NotificacaoService = {
  async criar(body: Record<string, unknown>) {
    const destinatarioId = extrairDestinatarioId(body);
    const titulo = extrairTitulo(body);
    const tipo = extrairTipo(body);
    const mensagem = extrairMensagem(body);
    const aprovacaoId = extrairAprovacaoId(body);
    const destinatario = await NotificacaoRepository.buscarDestinatario(destinatarioId);

    const emailResult = destinatario?.email
      ? await NotificacaoEmailService.enviar({
          to: destinatario.email,
          subject: titulo,
          text: mensagem,
        })
      : { status: 'skipped' as const, reason: 'Destinatario sem e-mail cadastrado' };

    return NotificacaoRepository.criar({
      destinatario_id: destinatarioId,
      aprovacao_id: aprovacaoId,
      titulo,
      tipo,
      mensagem,
      email_destinatario: destinatario?.email ?? null,
      email_status: emailResult.status,
    });
  },

  async listar(destinatarioId: number) {
    return NotificacaoRepository.listarPorDestinatario(destinatarioId);
  },

  async contarNaoLidas(destinatarioId: number) {
    return NotificacaoRepository.contarNaoLidas(destinatarioId);
  },

  async marcarComoLida(id: number, destinatarioId: number) {
    return NotificacaoRepository.marcarComoLida(id, destinatarioId);
  },

  async marcarTodasComoLidas(destinatarioId: number) {
    return NotificacaoRepository.marcarTodasComoLidas(destinatarioId);
  },
};
