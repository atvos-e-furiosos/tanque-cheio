import {
  AtualizaproducaoService,
  AuthorizationError,
  ValidationError,
  Usuario,
} from '../../services/atualizaproducao.service';

jest.mock('../../services/sistema.log.service', () => ({
  registrarAtualizacao: jest.fn().mockResolvedValue(undefined),
}));

describe('AtualizaproducaoService', () => {
  const mockRepo = {
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
  };

  let service: AtualizaproducaoService;

  const admin: Usuario = { id: '1', nome: 'Admin', perfil: 'administrador' };
  const coordenador: Usuario = { id: '2', nome: 'Coord', perfil: 'coordenador' };
  const operador: Usuario = { id: '3', nome: 'Op', perfil: 'operador' };

  const registroBase = {
    id: 1,
    quantidade: 10,
    status: 'ativo',
    observacao: '',
    created_at: new Date(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    service = new AtualizaproducaoService(mockRepo as any);
  });

  // ─────────────────────────────────────────────
  // listar()
  // ─────────────────────────────────────────────

  it('delega listagem ao repositorio', async () => {
    mockRepo.findAll.mockResolvedValue([registroBase]);

    const result = await service.listar();
    expect(mockRepo.findAll).toHaveBeenCalled();
    expect(result).toHaveLength(1);
  });

  // ─────────────────────────────────────────────
  // cadastrar()
  // ─────────────────────────────────────────────

  it('lanca erro para quantidade zero', async () => {
    await expect(service.cadastrar({ quantidade: 0, status: 'ativo', observacao: '' })).rejects.toThrow(
      'Quantidade deve ser maior que zero',
    );
  });

  it('lanca erro para quantidade negativa', async () => {
    await expect(service.cadastrar({ quantidade: -5, status: 'ativo', observacao: '' })).rejects.toThrow(
      'Quantidade deve ser maior que zero',
    );
  });

  it('lanca erro para status vazio', async () => {
    await expect(service.cadastrar({ quantidade: 10, status: '  ', observacao: '' })).rejects.toThrow(
      'Status e obrigatorio',
    );
  });

  it('cadastra registro com dados validos', async () => {
    mockRepo.create.mockResolvedValue(registroBase);

    const result = await service.cadastrar({ quantidade: 10, status: 'ativo', observacao: '' });
    expect(result.id).toBe(1);
    expect(mockRepo.create).toHaveBeenCalled();
  });

  // ─────────────────────────────────────────────
  // atualizar()
  // ─────────────────────────────────────────────

  it('lanca AuthorizationError quando usuario nao autenticado', async () => {
    await expect(service.atualizar(undefined, 1, { status: 'finalizado' })).rejects.toBeInstanceOf(
      AuthorizationError,
    );
  });

  it('lanca AuthorizationError para perfil operador', async () => {
    await expect(service.atualizar(operador, 1, { status: 'finalizado' })).rejects.toBeInstanceOf(
      AuthorizationError,
    );
  });

  it('lanca ValidationError para campo proibido "id"', async () => {
    await expect(service.atualizar(admin, 1, { id: 99 } as any)).rejects.toBeInstanceOf(ValidationError);
  });

  it('lanca ValidationError para campo proibido "created_at"', async () => {
    await expect(service.atualizar(admin, 1, { created_at: new Date() } as any)).rejects.toBeInstanceOf(
      ValidationError,
    );
  });

  it('lanca ValidationError para payload vazio', async () => {
    await expect(service.atualizar(admin, 1, {})).rejects.toBeInstanceOf(ValidationError);
  });

  it('atualiza com perfil admin e dados validos', async () => {
    mockRepo.update.mockResolvedValue({ ...registroBase, status: 'finalizado' });

    const result = await service.atualizar(admin, 1, { status: 'finalizado' });
    expect(result.status).toBe('finalizado');
  });

  it('atualiza com perfil coordenador e dados validos', async () => {
    mockRepo.update.mockResolvedValue({ ...registroBase, quantidade: 20 });

    const result = await service.atualizar(coordenador, 1, { quantidade: 20 });
    expect(result.quantidade).toBe(20);
  });
});
