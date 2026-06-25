import { Router, Request, Response, NextFunction } from 'express';
import { HistoricoViewController } from '../controllers/historico.controller';
import { AuthUser } from '../helpers/jwt';

const router = Router();

/**
 * Middleware local para checar o Admin.
 * Como o 'requireAuth' já rodou globalmente no app.ts,
 * o objeto do usuário logado já está disponível com 100% de certeza em res.locals.user!
 */
const verificarPerfilAdmin = (req: Request, res: Response, next: NextFunction): void => {
  const user = res.locals.user as AuthUser;

  // Garante que o usuário existe e valida o perfil sem se importar com maiúsculas/minúsculas
  const perfilUsuario = user?.perfil?.toLowerCase();

  if (perfilUsuario === 'admin' || perfilUsuario === 'administrador') {
    next(); // É admin! Pode prosseguir para a View
    return;
  }

  // Se não for admin, impede o acesso com erro 403 (Proibido)
  res.status(403).json({ 
    message: 'Acesso proibido: Esta página é exclusiva para administradores.' 
  });
};

// Aplica a rota chamando a verificação leve de perfil
router.get('/historico', verificarPerfilAdmin, HistoricoViewController.renderizarPagina);

export default router;