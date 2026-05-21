import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/userRepository';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const JWT_SECRET = process.env.JWT_SECRET ?? 'jwt-secret-123';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1h';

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
    console.log('[LoginService] autenticar chamado', { email });
    const validationErrors: string[] = [];

    if (!email) {
      validationErrors.push('email é obrigatório');
    } else if (!EMAIL_PATTERN.test(email)) {
      validationErrors.push('email inválido');
    }

    if (!senha) {
      validationErrors.push('senha é obrigatória');
    }

    if (validationErrors.length > 0) {
      throw new ServiceError('Dados de login inválidos', 400, validationErrors);
    }

    const user = await this.repository.findByEmail(email);
    if (!user) {
      throw new ServiceError('Usuário ou senha inválidos', 401);
    }

    const isValid = await bcrypt.compare(senha, user.senha_hash);
    if (!isValid) {
      throw new ServiceError('Usuário ou senha inválidos', 401);
    }

    const token = jwt.sign(
      {
        sub: user.id,
        name: user.name,
        email: user.email,
        permissoes: user.permissoes,
      },
      JWT_SECRET,
      {
        expiresIn: JWT_EXPIRES_IN,
      }
    );

    return token;
  }
}
