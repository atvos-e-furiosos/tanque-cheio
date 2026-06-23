import { AppError } from '../helpers/app.error';
import { AprovacaoRepository } from '../repositories/aprovacao.repository';
import { EntidadeRepository, EntidadeTipo } from '../repositories/entidade.repository';
import { ProcessarAprovacaoInput, Solicitacao } from '../repositories/models/solicitacao';

const PERFIS_APROVADORES = new Set(['ADMINISTRADOR', 'ADMIN']);
const ENTIDADE_TIPOS = new Set<EntidadeTipo>(['parceiro', 'fornecedores']);

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function extrairAlteracaoAplicavel(solicitacao: Solicitacao): {
  tipo: EntidadeTipo;
  id: number;
  dados: Record<string, unknown>;
} | null {
  const data = asRecord(solicitacao.dados_alteracao);
  const tipo = data.entidade_tipo;
  const id = Number(data.entidade_id);
  const dados = asRecord(data.dados_solicitados);

  if (typeof tipo !== 'string' || !ENTIDADE_TIPOS.has(tipo as EntidadeTipo)) {
    return null;
  }

  if (!Number.isInteger(id) || id <= 0 || Object.keys(dados).length === 0) {
    return null;
  }

  return {
    tipo: tipo as EntidadeTipo,
    id,
    dados,
  };
}

export class AprovacaoService {
  constructor(private readonly aprovacaoRepository = new AprovacaoRepository()) {}

  async listar(): Promise<Solicitacao[]> {
    return this.aprovacaoRepository.findAll();
  }

  async criarSolicitacao(dados: {
    titulo: string;
    descricao: string;
    dados_alteracao: Record<string, unknown>;
  }): Promise<Solicitacao> {
    return this.aprovacaoRepository.criarSolicitacao(dados);
  }

  async processar(id: number, input: ProcessarAprovacaoInput): Promise<Solicitacao> {
    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError('Id da solicitacao invalido', 400);
    }

    if (!PERFIS_APROVADORES.has(input.perfilUsuario.toUpperCase())) {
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

      if (input.decisao === 'APROVAR') {
        const alteracao = extrairAlteracaoAplicavel(solicitacao);

        if (alteracao) {
          await EntidadeRepository.atualizar(
            alteracao.tipo,
            alteracao.id,
            alteracao.dados,
            input.aprovadorId,
            client,
          );
        }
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
