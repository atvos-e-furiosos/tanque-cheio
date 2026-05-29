import type { Usuario } from './atualizaproducao.service';

export type RegistroAtualizacaoLog = {
  timestamp: Date;
  usuario: Usuario;
  id: number;
  payload: object;
};

export async function registrarAtualizacao(
  registro: RegistroAtualizacaoLog,
): Promise<void> {
  console.log('[SISTEMA_LOG] registrarAtualizacao()', registro);
}
