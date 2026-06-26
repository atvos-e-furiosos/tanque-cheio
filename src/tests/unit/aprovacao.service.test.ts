import { AppError } from '../../helpers/app.error';
import { AprovacaoService } from '../../services/aprovacao.service';

describe('AprovacaoService', () => {
  const repository = {
    withTransaction: jest.fn(),
    findById: jest.fn(),
    processar: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('retorna 400 quando o id da solicitacao e invalido', async () => {
    const service = new AprovacaoService(repository);

    await expect(
      service.processar(0, {
        decisao: 'APROVAR',
        aprovadorId: 10,
        perfilUsuario: 'ADMINISTRADOR',
      }),
    ).rejects.toMatchObject<AppError>({
      statusCode: 400,
      message: 'Id da solicitacao invalido',
    });

    expect(repository.withTransaction).not.toHaveBeenCalled();
  });

  it('retorna 403 quando o usuario nao tem perfil permitido', async () => {
    const service = new AprovacaoService(repository);

    await expect(
      service.processar(1, {
        decisao: 'APROVAR',
        aprovadorId: 10,
        perfilUsuario: 'OPERADOR',
      }),
    ).rejects.toMatchObject<AppError>({
      statusCode: 403,
      message: 'Usuario nao autorizado a processar aprovacoes',
    });

    expect(repository.withTransaction).not.toHaveBeenCalled();
  });
});
