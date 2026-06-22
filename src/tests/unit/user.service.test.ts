import bcrypt from 'bcrypt';
import { UserRepository, UserRecord } from '../../repositories/user.repository';
import { UserService } from '../../services/user.service';

const usuario: UserRecord = {
  id: 1,
  nome: 'Usuario Teste',
  email: 'usuario@teste.com',
  senha_hash: 'hash',
  perfil: 'admin',
  status: 'pendente',
};

describe('UserService', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('cadastra usuario novo com senha em hash e status pendente', async () => {
    jest.spyOn(UserRepository.prototype, 'findByEmail').mockResolvedValue(null);
    jest.spyOn(bcrypt, 'genSalt').mockImplementation(async () => 'salt');
    jest.spyOn(bcrypt, 'hash').mockImplementation(async () => 'hash-gerado');
    const cadastrar = jest.spyOn(UserRepository.prototype, 'cadastrar').mockResolvedValue({
      ...usuario,
      senha_hash: 'hash-gerado',
    });

    const result = await new UserService().cadastrar('Usuario Teste', usuario.email, 'senha123', 'admin');

    expect(cadastrar).toHaveBeenCalledWith('Usuario Teste', usuario.email, 'hash-gerado', 'admin', 'pendente');
    expect(result.senha_hash).toBe('hash-gerado');
  });

  it('rejeita cadastro quando o e-mail ja existe', async () => {
    jest.spyOn(UserRepository.prototype, 'findByEmail').mockResolvedValue(usuario);
    const cadastrar = jest.spyOn(UserRepository.prototype, 'cadastrar');

    await expect(new UserService().cadastrar('Usuario Teste', usuario.email, 'senha123', 'admin'))
      .rejects
      .toThrow('E-mail');

    expect(cadastrar).not.toHaveBeenCalled();
  });

  it('rejeita status invalido na aprovacao', async () => {
    const atualizarStatus = jest.spyOn(UserRepository.prototype, 'atualizarStatus');

    await expect(new UserService().aprovarOuReprovar(1, 'bloqueado', 99))
      .rejects
      .toThrow('Status');

    expect(atualizarStatus).not.toHaveBeenCalled();
  });

  it('retorna erro quando usuario aprovado nao existe', async () => {
    jest.spyOn(UserRepository.prototype, 'atualizarStatus').mockResolvedValue(null);

    await expect(new UserService().aprovarOuReprovar(999, 'ativo', 99))
      .rejects
      .toThrow('Usu');
  });

  it('aprova usuario com status ativo', async () => {
    jest.spyOn(UserRepository.prototype, 'atualizarStatus').mockResolvedValue({
      ...usuario,
      status: 'ativo',
    });

    const result = await new UserService().aprovarOuReprovar(usuario.id, 'ativo', 99);

    expect(result.status).toBe('ativo');
  });

  it('reprova usuario com status reprovado', async () => {
    jest.spyOn(UserRepository.prototype, 'atualizarStatus').mockResolvedValue({
      ...usuario,
      status: 'reprovado',
    });

    const result = await new UserService().aprovarOuReprovar(usuario.id, 'reprovado', 99);

    expect(result.status).toBe('reprovado');
  });
});
