import { Router } from 'express';
import { InteracaoController } from '../controllers/alteracao.controller';

const router = Router();

router.post('/interacoes', InteracaoController.criar);
router.get('/interacoes/:entidadeId/historico', InteracaoController.historico);

export default router;
