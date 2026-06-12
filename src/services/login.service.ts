import bcrypt from 'bcrypt';
import jwt, { SignOptions } from 'jsonwebtoken';
import { UserRepository } from '../repositories/user.repository';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const JWT_SECRET = process.env.JWT_SECRET ?? 'jwt-secret-123';
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN ?? '1h') as SignOptions['expiresIn'];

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

    return jwt.sign(
      {
        sub: user.id,
        name: user.nome,
        email: user.email,
        permissoes: user.perfil,
      },
      JWT_SECRET,
      {
        expiresIn: JWT_EXPIRES_IN,
      },
    );
  }
}
