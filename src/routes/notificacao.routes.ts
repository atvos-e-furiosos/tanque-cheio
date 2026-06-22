import { Router } from 'express';
import { NotificacaoController } from '../controllers/notificacao.controller';

const router = Router();

router.get('/api/notificacoes', NotificacaoController.listar);
router.post('/notificacoes', NotificacaoController.criar);
router.post('/notificacoes/:id/lida', NotificacaoController.marcarComoLida);
router.post('/notificacoes/lidas', NotificacaoController.marcarTodasComoLidas);

export default router;
