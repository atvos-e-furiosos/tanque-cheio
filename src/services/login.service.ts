/* ============================================================================
 * REVISÃO DO PROFESSOR — Semana 8 (Afonso) — COMENTÁRIO DE REVISÃO, NÃO ALTERA O CÓDIGO
 * Autenticação (bcrypt + JWT) bem feita no núcleo. A melhorar:
 *  - JWT_SECRET tem fallback hardcoded ('jwt-secret-123'). Em produção o
 *    segredo deve ser OBRIGATÓRIO (falhar se ausente), nunca um default.
 *  - ATENÇÃO: o login.controller.validate() usa OUTRO fallback ('secret').
 *    Com secrets diferentes, o token emitido aqui não valida lá. Centralizar
 *    o segredo numa única config compartilhada.
 *  - ENTREGA DE SEXTA (gestão de sessão no front): definir onde o front guarda
 *    o token. Preferir cookie httpOnly+SameSite a localStorage (mitiga XSS) e
 *    tratar expiração/renovação. Hoje o backend só devolve o token e não há
 *    fluxo de sessão no front.
 * ========================================================================== */
import bcrypt from 'bcrypt';
import { UserRepository } from '../repositories/user.repository';
import { signJwtToken } from '../helpers/jwt';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class ServiceError extends Error {
  statusCode: number;
  errors?: string[];

  constructor(message: string, statusCode = 400, errors?: string[]) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export class LoginService {
  private repository = new UserRepository();

  async authenticate(email: string, senha: string): Promise<string> {
    const validationErrors: string[] = [];

    if (!email) {
      validationErrors.push('email e obrigatorio');
    } else if (!EMAIL_PATTERN.test(email)) {
      validationErrors.push('email invalido');
    }

    if (!senha) {
      validationErrors.push('senha e obrigatoria');
    }

    if (validationErrors.length > 0) {
      throw new ServiceError('Dados de login invalidos', 400, validationErrors);
    }

    const user = await this.repository.findByEmail(email);
    if (!user) {
      throw new ServiceError('Usuario ou senha invalidos', 401);
    }

    if (user.status.toLowerCase() !== 'ativo') {
      throw new ServiceError('Usuario sem acesso ativo', 403);
    }

    const isValid = await bcrypt.compare(senha, user.senha_hash);
    if (!isValid) {
      throw new ServiceError('Usuario ou senha invalidos', 401);
    }

    return signJwtToken({
      id: user.id,
      nome: user.nome,
      email: user.email,
      perfil: user.perfil,
    });
  }
}