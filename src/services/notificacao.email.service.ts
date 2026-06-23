export type EmailNotificationPayload = {
  to: string;
  subject: string;
  text: string;
};

export type EmailNotificationResult = {
  status: 'pending_smtp' | 'skipped';
  reason?: string;
};

export const NotificacaoEmailService = {
  async enviar(payload: EmailNotificationPayload): Promise<EmailNotificationResult> {
    const smtpReady = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD);

    if (!smtpReady) {
      console.log('[NOTIFICACAO_EMAIL] SMTP nao configurado; envio preparado para integracao futura.', {
        to: payload.to,
        subject: payload.subject,
      });

      return {
        status: 'skipped',
        reason: 'SMTP nao configurado',
      };
    }

    console.log('[NOTIFICACAO_EMAIL] SMTP configurado; adaptador pronto para envio real.', {
      to: payload.to,
      subject: payload.subject,
    });

    return {
      status: 'pending_smtp',
      reason: 'Adaptador SMTP ainda nao implementado',
    };
  },
};
