import { Router } from 'express';
import { InteracaoController } from '../controllers/interacao.controller';

const router = Router();

router.post('/interacoes', InteracaoController.criar);
router.get('/interacoes/:entidadeId/historico', InteracaoController.historico);

export default router;
