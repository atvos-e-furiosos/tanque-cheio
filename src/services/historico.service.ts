import { HistoricoRepository, FiltrosHistorico } from '../repositories/historico.repository';

const FIELD_LABELS: Record<string, string> = {
  nome:                'Nome',
  cpf:                 'CPF',
  cnpj:                'CNPJ',
  telefone:            'Telefone',
  email:               'E-mail',
  cidade:              'Cidade',
  estado:              'Estado',
  unidade:             'Unidade',
  fazenda:             'Fazenda',
  area_contratada:     'Área contratada',
  area_potencial:      'Área potencial',
  modalidade_contrato: 'Modalidade do contrato',
  top15:               'Top 15',
  relevancia_area:     'Relevância da área',
  acesso_portal:       'Acesso ao portal',
  nome_portal:         'Nome no portal',
  data_nascimento:     'Data de nascimento',
  observacoes:         'Observações',
  status:              'Status',
  nome_empresa:        'Nome da empresa',
  sigla_empresa:       'Sigla da empresa',
  instancia:           'Instância',
  embaixador_unidade:  'Embaixador da unidade',
  nome_contrato:       'Nome do contrato',
  bp:                  'BP',
  codigo_fornecedor:   'Código do fornecedor',
  meta_acordada:       'Meta acordada',
  volume_fornecimento: 'Volume de fornecimento',
};

const CAMPOS_SISTEMA = new Set([
  'id', 'criado_em', 'atualizado_em', 'deletado', 'deletado_em', 'deletado_por', 'responsavel_id',
]);

function buildDiffDescription(
  antigo: Record<string, unknown>,
  novo: Record<string, unknown>,
): string {
  const linhas: string[] = [];

  for (const campo of Object.keys(novo)) {
    if (CAMPOS_SISTEMA.has(campo)) continue;
    if (!(campo in FIELD_LABELS)) continue; // ignora campos sem label legível

    const vAnteriorRaw = antigo[campo];
    const vNovoRaw     = novo[campo];

    if (String(vAnteriorRaw ?? '') === String(vNovoRaw ?? '')) continue;

    const vAnterior = vAnteriorRaw !== null && vAnteriorRaw !== undefined && vAnteriorRaw !== ''
      ? String(vAnteriorRaw) : null;
    const vNovo = vNovoRaw !== null && vNovoRaw !== undefined && vNovoRaw !== ''
      ? String(vNovoRaw) : null;

    const label = FIELD_LABELS[campo];

    if (vAnterior && vNovo) {
      linhas.push(`${label} alterado de "${vAnterior}" para "${vNovo}".`);
    } else if (!vAnterior && vNovo) {
      linhas.push(`${label} definido como "${vNovo}".`);
    } else if (vAnterior && !vNovo) {
      linhas.push(`${label} removido (era "${vAnterior}").`);
    }
  }

  return linhas.length > 0 ? linhas.join('\n') : 'Cadastro atualizado.';
}

function parseJson(value: unknown): Record<string, unknown> | null {
  if (!value) return null;
  try {
    const parsed = typeof value === 'string' ? JSON.parse(value) : value;
    return typeof parsed === 'object' && parsed !== null ? parsed as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

const DESCRICOES_GENERICAS = new Set([
  'cadastro atualizado.',
  'alteração registrada.',
  'registro de alteração.',
]);

function buildIniciais(nome: string | null | undefined): string {
  if (!nome) return 'AT';
  return nome
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('') || 'AT';
}

const LABEL_OPERACAO: Record<string, string> = {
  cadastro:    'Criação',
  atualizacao: 'Atualização',
  inativacao:  'Inativação',
};

const LABEL_TIPO: Record<string, string> = {
  parceiro:     'Parceiro',
  fornecedores: 'Fornecedor',
};

export const HistoricoService = {
  async buscarRecentes(limite: number = 10) {
    const registros = await HistoricoRepository.buscarRecentes(limite);
    const TZ = 'America/Sao_Paulo';

    return registros.map((item: any) => {
      const dataObj = item.criado_em ? new Date(item.criado_em) : new Date();
      return {
        id:             item.id,
        entidade_nome:  item.entidade_nome ?? 'Sem nome',
        entidade_tipo:  LABEL_TIPO[item.entidade_tipo] ?? item.entidade_tipo,
        entidade_tipo_raw: item.entidade_tipo,
        entidade_id:    item.entidade_id,
        operacao:       LABEL_OPERACAO[item.operacao_auditoria] ?? 'Atualização',
        autor_nome:     item.autor_nome ?? 'Sistema',
        autor_iniciais: buildIniciais(item.autor_nome),
        data_formatada: dataObj.toLocaleDateString('pt-BR', { timeZone: TZ }),
      };
    });
  },

  /**
   * Busca o histórico de alterações de uma entidade específica (parceiro ou fornecedor).
   * Usa a tabela historico_alteracao filtrando por entidade_id e entidade_tipo.
   */
  async buscarPorEntidade(entidadeId: number, entidadeTipo: string) {
    const registros = await HistoricoRepository.listarComFiltros({
      entidadeId,
      entidadeTipo,
    });

    return registros.map((item: any) => {
      const dataObjeto = item.criado_em ? new Date(item.criado_em) : new Date();

      const TZ = 'America/Sao_Paulo';
      const anoMes     = dataObjeto.toLocaleDateString('pt-BR', { year: 'numeric', month: '2-digit', timeZone: TZ }).split('/').reverse().join('/').slice(0, 7);
      const dia        = dataObjeto.toLocaleDateString('pt-BR', { day: '2-digit', timeZone: TZ }).split('/')[0];
      const horaMinuto = dataObjeto.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: TZ });

      const autorNome   = item.autor_nome   ?? 'Sistema';
      const autorPerfil = item.autor_perfil ?? 'Sistema';

      // Resolve a descrição: usa a gravada no banco; se for genérica e existirem
      // dados da auditoria, deriva o diff em tempo de leitura.
      let descricao: string = item.descricao ?? 'Registro de alteração.';
      const descricaoEhGenerica = DESCRICOES_GENERICAS.has(descricao.trim().toLowerCase());

      if (descricaoEhGenerica) {
        const anterior = parseJson(item.valor_anterior);
        const novo     = parseJson(item.valor_novo);

        if (anterior && novo) {
          descricao = buildDiffDescription(anterior, novo);
        } else if (novo && item.operacao_auditoria === 'atualizacao') {
          // Sem estado anterior — mostra os campos presentes no novo estado
          const campos = Object.keys(novo)
            .filter(c => !CAMPOS_SISTEMA.has(c) && c in FIELD_LABELS && novo[c] !== null && novo[c] !== undefined && novo[c] !== '')
            .map(c => `${FIELD_LABELS[c]}: "${novo[c]}"`)
            .join('\n');
          descricao = campos.length > 0 ? `Cadastro atualizado.\n${campos}` : descricao;
        }
      }

      const descricaoLower = descricao.toLowerCase();
      let tipoNormalizado: string;
      if (descricaoLower.includes('criado') || descricaoLower.includes('criação')) {
        tipoNormalizado = 'cadastro';
      } else if (descricaoLower.includes('inativado')) {
        tipoNormalizado = 'edicao';
      } else if (descricaoLower.includes('solicitacao') || descricaoLower.includes('solicitação')) {
        tipoNormalizado = 'solicitacao';
      } else if (descricaoLower.includes('analise') || descricaoLower.includes('análise')) {
        tipoNormalizado = 'analise';
      } else if (descricaoLower.includes('aprovado') || descricaoLower.includes('aprovação')) {
        tipoNormalizado = 'aprovacao';
      } else {
        tipoNormalizado = 'edicao';
      }

      return {
        id:             item.id,
        tipo:           tipoNormalizado,
        observacoes:    descricao,
        criado_em:      item.criado_em ?? new Date().toISOString(),
        data_interacao: item.criado_em ?? new Date().toISOString(),
        hora_formatada: horaMinuto,
        data_ano_mes:   anoMes,
        data_dia:       dia,
        autor_nome:     autorNome,
        autor_perfil:   autorPerfil,
        autor_iniciais: buildIniciais(autorNome),
      };
    });
  },
};
