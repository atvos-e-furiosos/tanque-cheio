import { UserService } from '../../services/user.service';
import { UserRepository } from '../../repositories/user.repository';
import bcrypt from 'bcrypt';

jest.mock('../../repositories/user.repository');
jest.mock('bcrypt');

const MockUserRepository = UserRepository as jest.MockedClass<typeof UserRepository>;
const mockBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('UserService', () => {
  let service: UserService;
  let mockRepo: jest.Mocked<UserRepository>;

  const usuarioBase = {
    id: 1,
    nome: 'Teste',
    email: 'teste@b.com',
    senha_hash: 'hash',
    perfil: 'operador',
    status: 'pendente',
  };

  beforeEach(() => {
    MockUserRepository.mockClear();
    service = new UserService();
    mockRepo = MockUserRepository.mock.instances[0] as jest.Mocked<UserRepository>;
  });

  // ─────────────────────────────────────────────
  // cadastrar()
  // ─────────────────────────────────────────────

  it('lanca erro quando e-mail ja esta cadastrado', async () => {
    mockRepo.findByEmail.mockResolvedValue(usuarioBase);

    await expect(service.cadastrar('Novo', 'teste@b.com', 'senha', 'operador')).rejects.toThrow(
      'E-mail já cadastrado',
    );
    expect(mockRepo.cadastrar).not.toHaveBeenCalled();
  });

  it('cadastra usuario com senha hasheada e status pendente', async () => {
    mockRepo.findByEmail.mockResolvedValue(null);
    (mockBcrypt.genSalt as jest.Mock).mockResolvedValue('salt');
    (mockBcrypt.hash as jest.Mock).mockResolvedValue('hash_seguro');
    mockRepo.cadastrar.mockResolvedValue({ ...usuarioBase, email: 'novo@b.com', senha_hash: 'hash_seguro' });

    const result = await service.cadastrar('Teste', 'novo@b.com', 'senha123', 'operador');

    expect(mockRepo.cadastrar).toHaveBeenCalledWith('Teste', 'novo@b.com', 'hash_seguro', 'operador', 'pendente');
    expect(result.status).toBe('pendente');
  });

  // ─────────────────────────────────────────────
  // aprovarOuReprovar()
  // ─────────────────────────────────────────────

  it('lanca erro para status invalido', async () => {
    await expect(service.aprovarOuReprovar(1, 'suspenso', 99)).rejects.toThrow(
      'Status inválido. Use "ativo" ou "reprovado".',
    );
  });

  it('lanca erro quando usuario nao e encontrado', async () => {
    mockRepo.atualizarStatus.mockResolvedValue(null);

    await expect(service.aprovarOuReprovar(999, 'ativo', 1)).rejects.toThrow('Usuário não encontrado');
  });

  it('aprova usuario com status ativo', async () => {
    mockRepo.atualizarStatus.mockResolvedValue({ ...usuarioBase, status: 'ativo' });

    const result = await service.aprovarOuReprovar(1, 'ativo', 1);
    expect(result.status).toBe('ativo');
  });

  it('reprova usuario com status reprovado', async () => {
    mockRepo.atualizarStatus.mockResolvedValue({ ...usuarioBase, status: 'reprovado' });

    const result = await service.aprovarOuReprovar(1, 'reprovado', 1);
    expect(result.status).toBe('reprovado');
  });
});
