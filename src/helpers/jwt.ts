import jwt, { SignOptions } from 'jsonwebtoken';

export type AuthUser = {
  id: number;
  nome: string;
  email: string;
  perfil: string;
};

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;

  if (secret) {
    return secret;
  }

  if (process.env.NODE_ENV === 'test') {
    return 'test-jwt-secret';
  }

  throw new Error('JWT_SECRET is not defined in the environment variables');
}

export function getJwtExpiresIn(): SignOptions['expiresIn'] {
  return (process.env.JWT_EXPIRES_IN ?? '1h') as SignOptions['expiresIn'];
}

export function signJwtToken(user: AuthUser): string {
  return jwt.sign(
    {
      id: user.id,
      nome: user.nome,
      name: user.nome,
      email: user.email,
      perfil: user.perfil,
      permissoes: user.perfil,
    },
    getJwtSecret(),
    {
      subject: String(user.id),
      expiresIn: getJwtExpiresIn(),
    },
  );
}

export function verifyJwtToken(token: string): AuthUser {
  const payload = jwt.verify(token, getJwtSecret()) as jwt.JwtPayload;
  const id = Number(payload.sub ?? payload.id);

  if (!Number.isInteger(id) || id <= 0 || !payload.email) {
    throw new Error('Token invalido');
  }

  return {
    id,
    nome: String(payload.nome ?? payload.name ?? payload.email),
    email: String(payload.email),
    perfil: String(payload.perfil ?? payload.permissoes ?? 'user'),
  };
}
