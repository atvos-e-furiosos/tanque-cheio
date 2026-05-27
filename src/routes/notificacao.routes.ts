import { Router } from 'express';
import { NotificacaoController } from '../controllers/notificacao.controller';

const router = Router();

router.post('/notificacoes', NotificacaoController.criar);

export default router;
