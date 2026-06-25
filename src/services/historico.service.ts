import { HistoricoRepository, FiltrosHistorico } from '../repositories/historico.repository';

export const HistoricoService = {
  async buscarHistoricoCompleto(filtros: FiltrosHistorico) {
    const tipoFiltro = filtros.tipo || 'Todos';
    const registrosBrutos = await HistoricoRepository.listarComFiltros({ tipo: tipoFiltro });

    return registrosBrutos.map((item: any) => {
      // 1. Tratamento seguro da data recebida do Supabase
      const dataObjeto = item.criado_em ? new Date(item.criado_em) : new Date();
      
      const ano = dataObjeto.getFullYear();
      const mes = String(dataObjeto.getMonth() + 1).padStart(2, '0');
      const anoMes = `${ano}/${mes}`; 
      const dia = String(dataObjeto.getDate()).padStart(2, '0'); 
      const horaMinuto = dataObjeto.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); 

      // 2. Como não temos o nome do usuário nesta tabela, vamos usar o tipo da entidade (ex: Contrato) 
      // para gerar as iniciais que aparecem na timeline (ex: "Contrato" vira "CO")
      const termoIniciais = item.tipo || 'AU'; // AU de Auditoria caso venha vazio
      const iniciais = termoIniciais.substring(0, 2).toUpperCase();

      // 3. Define o ícone correto baseado no tipo da entidade alterada
      let icone = '/assets/icons/atualiza-escrita-icon.svg'; 
      const tipoLower = String(item.tipo || '').toLowerCase();
      
      if (tipoLower.includes('cadastro') || tipoLower.includes('criação')) {
        icone = '/assets/icons/aprovado-icon.svg';
      } else if (tipoLower.includes('solicitação')) {
        icone = '/assets/icons/solicitacao-icon.svg';
      }

      return {
        id: item.id,
        tipo: item.tipo || 'Alteração', // Exibe o tipo da entidade na timeline
        descricao: item.descricao || 'Nenhuma descrição fornecida.', // Exibe a descricao_resumida
        anoMes,
        dia,
        horario: horaMinuto,
        iniciais,
        // Mantemos os campos preenchidos com dados alternativos para não quebrar o HTML da sua View
        usuarioNome: `ID da Entidade: ${item.entidade_id || 'N/A'}`,
        usuarioCargo: `Ref: Auditoria #${item.auditoria_id || 'N/A'}`,
        icone
      };
    });
  }
};