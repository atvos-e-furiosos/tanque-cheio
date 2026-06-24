import { AppError } from '../helpers/app.error';
import { AprovacaoRepository } from '../repositories/aprovacao.repository';
import { ProcessarAprovacaoInput, Solicitacao } from '../repositories/models/solicitacao';

// Perfis permitidos, normalizados em lowercase para evitar discrepancias
const PERFIS_APROVADORES = new Set([
  'aprovador',
  'admin',
  'administrador',
  'coordenador',
  'gerente',
]);

export class AprovacaoService {
  constructor(private readonly aprovacaoRepository = new AprovacaoRepository()) {}

  async listar(): Promise<Solicitacao[]> {
    return this.aprovacaoRepository.findAll();
  }

  async processar(id: number, input: ProcessarAprovacaoInput): Promise<Solicitacao> {
    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError('Id da solicitacao invalido', 400);
    }

    const perfilNormalized = (input.perfilUsuario ?? '').trim().toLowerCase();
    if (!perfilNormalized || !PERFIS_APROVADORES.has(perfilNormalized)) {
      throw new AppError('Usuario nao autorizado a processar aprovacoes', 403);
    }

    return this.aprovacaoRepository.withTransaction(async (client) => {
      const solicitacao = await this.aprovacaoRepository.findById(id, client);

      if (!solicitacao) {
        throw new AppError('Solicitacao nao encontrada', 404);
      }

      if (solicitacao.status !== 'PENDENTE') {
        throw new AppError('Solicitacao ja processada', 409);
      }

      return this.aprovacaoRepository.processar(
        id,
        input.decisao,
        input.aprovadorId,
        input.justificativa,
        client,
      );
    });
  }
}
