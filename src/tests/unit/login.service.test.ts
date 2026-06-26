import bcrypt from 'bcrypt';
import { LoginService } from '../../services/login.service';
import { UserRepository } from '../../repositories/user.repository';
import { signJwtToken } from '../../helpers/jwt';

jest.mock('bcrypt');
jest.mock('../../repositories/user.repository');
jest.mock('../../helpers/jwt');

const mockedBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;
const mockedSignJwtToken = signJwtToken as jest.MockedFunction<typeof signJwtToken>;

const usuarioAtivo = {
  id: 1,
  nome: 'Usuario Teste',
  email: 'usuario@teste.com',
  senha_hash: 'hash_senha',
  perfil: 'administrador',
  status: 'ativo',
};

describe('LoginService', () => {
  const findByEmail = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (UserRepository as jest.Mock).mockImplementation(() => ({
      findByEmail,
    }));
    mockedSignJwtToken.mockReturnValue('token-assinado');
  });

  it('retorna token quando email, senha e status sao validos', async () => {
    findByEmail.mockResolvedValue(usuarioAtivo);
    mockedBcrypt.compare.mockResolvedValue(true as never);

    const token = await new LoginService().authenticate('usuario@teste.com', 'senha123');

    expect(token).toBe('token-assinado');
    expect(findByEmail).toHaveBeenCalledWith('usuario@teste.com');
    expect(mockedSignJwtToken).toHaveBeenCalledWith({
      id: usuarioAtivo.id,
      nome: usuarioAtivo.nome,
      email: usuarioAtivo.email,
      perfil: usuarioAtivo.perfil,
    });
  });

  it('rejeita email invalido e senha vazia com status 400', async () => {
    await expect(new LoginService().authenticate('email-invalido', '')).rejects.toMatchObject({
      message: 'Dados de login invalidos',
      statusCode: 400,
      errors: ['email invalido', 'senha e obrigatoria'],
    });
    expect(findByEmail).not.toHaveBeenCalled();
  });

  it('rejeita usuario inexistente com status 401', async () => {
    findByEmail.mockResolvedValue(null);

    await expect(new LoginService().authenticate('usuario@teste.com', 'senha123')).rejects.toMatchObject({
      message: 'Usuario ou senha invalidos',
      statusCode: 401,
    });
  });

  it('rejeita usuario inativo com status 403', async () => {
    findByEmail.mockResolvedValue({ ...usuarioAtivo, status: 'inativo' });

    await expect(new LoginService().authenticate('usuario@teste.com', 'senha123')).rejects.toMatchObject({
      message: 'Usuario sem acesso ativo',
      statusCode: 403,
    });
    expect(mockedBcrypt.compare).not.toHaveBeenCalled();
  });

  it('rejeita senha incorreta com status 401', async () => {
    findByEmail.mockResolvedValue(usuarioAtivo);
    mockedBcrypt.compare.mockResolvedValue(false as never);

    await expect(new LoginService().authenticate('usuario@teste.com', 'senha-errada')).rejects.toMatchObject({
      message: 'Usuario ou senha invalidos',
      statusCode: 401,
    });
  });
});
