import bcrypt from 'bcrypt';
import { UserRepository, UserRecord } from '../../repositories/user.repository';
import { LoginService } from '../../services/login.service';

const usuarioAtivo: UserRecord = {
  id: 1,
  nome: 'Usuario Teste',
  email: 'usuario@teste.com',
  senha_hash: 'hash-valido',
  perfil: 'admin',
  status: 'ativo',
};

describe('LoginService', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('retorna 400 quando o e-mail possui formato invalido', async () => {
    const findByEmail = jest.spyOn(UserRepository.prototype, 'findByEmail');

    await expect(new LoginService().authenticate('email-invalido', 'senha123'))
      .rejects
      .toMatchObject({
        statusCode: 400,
        errors: expect.arrayContaining(['email invalido']),
      });

    expect(findByEmail).not.toHaveBeenCalled();
  });

  it('retorna 403 quando o usuario nao esta ativo', async () => {
    jest.spyOn(UserRepository.prototype, 'findByEmail').mockResolvedValue({
      ...usuarioAtivo,
      status: 'pendente',
    });

    await expect(new LoginService().authenticate(usuarioAtivo.email, 'senha123'))
      .rejects
      .toMatchObject({
        statusCode: 403,
        message: 'Usuario sem acesso ativo',
      });
  });

  it('retorna 401 quando a senha nao corresponde ao hash salvo', async () => {
    jest.spyOn(UserRepository.prototype, 'findByEmail').mockResolvedValue(usuarioAtivo);
    jest.spyOn(bcrypt, 'compare').mockImplementation(async () => false);

    await expect(new LoginService().authenticate(usuarioAtivo.email, 'senha-incorreta'))
      .rejects
      .toMatchObject({
        statusCode: 401,
        message: 'Usuario ou senha invalidos',
      });
  });
});
