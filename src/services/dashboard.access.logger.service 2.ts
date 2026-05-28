import { DashboardUsuario } from '../repositories/models/dashboard.model';

export async function registrarAcesso(
  timestamp: Date,
  usuario: DashboardUsuario,
  dashboard: string,
): Promise<void> {
  console.log('[EXTERNAL] registrarAcesso()', {
    timestamp,
    usuario: usuario.id,
    dashboard,
  });
}
