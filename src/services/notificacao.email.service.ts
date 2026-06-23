import net from 'node:net';
import tls from 'node:tls';

export type EmailNotificationPayload = {
  to: string;
  subject: string;
  text: string;
};

export type EmailNotificationResult = {
  status: 'sent' | 'failed' | 'skipped';
  reason?: string;
};

type SmtpConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
  secure: boolean;
  startTls: boolean;
};

function readSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;

  if (!host || !user || !password) {
    return null;
  }

  const secure = process.env.SMTP_SECURE === 'true';
  const port = Number(process.env.SMTP_PORT ?? (secure ? 465 : 587));

  return {
    host,
    port: Number.isFinite(port) ? port : secure ? 465 : 587,
    user,
    password,
    from: process.env.SMTP_FROM ?? user,
    secure,
    startTls: process.env.SMTP_STARTTLS !== 'false',
  };
}

function encodeHeader(value: string): string {
  return Buffer.from(value, 'utf8').toString('base64');
}

function formatMessage(payload: EmailNotificationPayload, from: string): string {
  const safeText = payload.text.replace(/\r?\n\./g, '\n..');

  return [
    `From: ${from}`,
    `To: ${payload.to}`,
    `Subject: =?UTF-8?B?${encodeHeader(payload.subject)}?=`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    '',
    safeText,
    '.',
    '',
  ].join('\r\n');
}

function createSocket(config: SmtpConfig): Promise<net.Socket | tls.TLSSocket> {
  return new Promise((resolve, reject) => {
    const socket = config.secure
      ? tls.connect({ host: config.host, port: config.port, servername: config.host }, () => resolve(socket))
      : net.connect({ host: config.host, port: config.port }, () => resolve(socket));

    socket.setTimeout(Number(process.env.SMTP_TIMEOUT_MS ?? 10000));
    socket.once('error', reject);
    socket.once('timeout', () => {
      socket.destroy();
      reject(new Error('Timeout ao conectar no SMTP'));
    });
  });
}

function readResponse(socket: net.Socket | tls.TLSSocket): Promise<string> {
  return new Promise((resolve, reject) => {
    let buffer = '';

    const cleanup = () => {
      socket.off('data', onData);
      socket.off('error', onError);
      socket.off('timeout', onTimeout);
    };

    const onData = (chunk: Buffer) => {
      buffer += chunk.toString('utf8');
      const lines = buffer.split(/\r?\n/).filter(Boolean);
      const last = lines[lines.length - 1];

      if (last && /^\d{3}\s/.test(last)) {
        cleanup();
        resolve(buffer);
      }
    };

    const onError = (error: Error) => {
      cleanup();
      reject(error);
    };

    const onTimeout = () => {
      cleanup();
      reject(new Error('Timeout aguardando resposta SMTP'));
    };

    socket.on('data', onData);
    socket.once('error', onError);
    socket.once('timeout', onTimeout);
  });
}

async function sendCommand(socket: net.Socket | tls.TLSSocket, command: string, expected: number[]): Promise<string> {
  socket.write(`${command}\r\n`);
  const response = await readResponse(socket);
  const code = Number(response.slice(0, 3));

  if (!expected.includes(code)) {
    throw new Error(`SMTP respondeu ${code} para ${command.split(' ')[0]}`);
  }

  return response;
}

async function upgradeToTls(socket: net.Socket, config: SmtpConfig): Promise<tls.TLSSocket> {
  return new Promise((resolve, reject) => {
    const secureSocket = tls.connect({ socket, servername: config.host }, () => resolve(secureSocket));
    secureSocket.once('error', reject);
  });
}

async function enviarViaSmtp(payload: EmailNotificationPayload, config: SmtpConfig): Promise<void> {
  let socket = await createSocket(config);

  try {
    await readResponse(socket);
    await sendCommand(socket, `EHLO ${process.env.SMTP_HELO_DOMAIN ?? 'localhost'}`, [250]);

    if (!config.secure && config.startTls) {
      await sendCommand(socket, 'STARTTLS', [220]);
      socket = await upgradeToTls(socket as net.Socket, config);
      await sendCommand(socket, `EHLO ${process.env.SMTP_HELO_DOMAIN ?? 'localhost'}`, [250]);
    }

    await sendCommand(socket, 'AUTH LOGIN', [334]);
    await sendCommand(socket, Buffer.from(config.user).toString('base64'), [334]);
    await sendCommand(socket, Buffer.from(config.password).toString('base64'), [235]);
    await sendCommand(socket, `MAIL FROM:<${config.from}>`, [250]);
    await sendCommand(socket, `RCPT TO:<${payload.to}>`, [250, 251]);
    await sendCommand(socket, 'DATA', [354]);
    await sendCommand(socket, formatMessage(payload, config.from), [250]);
    await sendCommand(socket, 'QUIT', [221]);
  } finally {
    socket.destroy();
  }
}

export const NotificacaoEmailService = {
  async enviar(payload: EmailNotificationPayload): Promise<EmailNotificationResult> {
    const config = readSmtpConfig();

    if (!config) {
      console.log('[NOTIFICACAO_EMAIL] SMTP nao configurado; envio preparado para integracao futura.', {
        to: payload.to,
        subject: payload.subject,
      });

      return {
        status: 'skipped',
        reason: 'SMTP nao configurado',
      };
    }

    try {
      await enviarViaSmtp(payload, config);
      return { status: 'sent' };
    } catch (error) {
      const reason = error instanceof Error ? error.message : 'Falha desconhecida no SMTP';
      console.error('[NOTIFICACAO_EMAIL] Falha no envio SMTP.', {
        to: payload.to,
        subject: payload.subject,
        reason,
      });
      return { status: 'failed', reason };
    }
  },
};
