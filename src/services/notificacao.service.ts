import { ValidationError } from '../helpers/app.error';
import { NotificacaoRepository } from '../repositories/notificacao.repository';

export const NotificacaoService = {
  async criar(body: Record<string, unknown>) {
    const destinatarioId = Number(body.destinatarioId ?? body.destinatario_id);
    const mensagem = String(body.mensagem ?? body.titulo ?? '').trim();
    const aprovacaoId = body.aprovacaoId ?? body.aprovacao_id;

    if (!Number.isInteger(destinatarioId) || destinatarioId <= 0) {
      throw new ValidationError('destinatarioId inválido');
    }
    if (!mensagem) {
      throw new ValidationError('mensagem é obrigatória');
    }

    return NotificacaoRepository.criar({
      destinatario_id: destinatarioId,
      aprovacao_id: aprovacaoId ? Number(aprovacaoId) : null,
      mensagem,
    });
  },
};
