import { HistoricoRepository, FiltrosHistorico } from '../repositories/historico.repository';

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

export const HistoricoService = {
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

      const anoMes = `${dataObjeto.getFullYear()}/${String(dataObjeto.getMonth() + 1).padStart(2, '0')}`;
      const dia    = String(dataObjeto.getDate()).padStart(2, '0');
      const horaMinuto = dataObjeto.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

      const autorNome   = item.autor_nome   ?? 'Atvos';
      const autorPerfil = item.autor_perfil ?? 'Sistema';

      // Deriva o tipo do filtro a partir da descricao_resumida gerada pelo repository
      // descricao_resumida exemplos: 'Cadastro criado.', 'Cadastro atualizado.', 'Cadastro inativado.'
      const descricaoLower = String(item.descricao ?? '').toLowerCase();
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
        tipoNormalizado = 'edicao'; // padrão para atualizações
      }


      return {
        id:            item.id,
        tipo:          tipoNormalizado,
        observacoes:   item.descricao ?? 'Registro de alteração.',
        criado_em:     item.criado_em ?? new Date().toISOString(),
        data_interacao:item.criado_em ?? new Date().toISOString(),
        autor_nome:    autorNome,
        autor_perfil:  autorPerfil,
        autor_iniciais: buildIniciais(autorNome),
      };
    });
  },
};