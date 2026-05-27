import { Router } from 'express';
import { AprovacaoController } from '../controllers/aprovacao.controller';

const router = Router();

router.get('/aprovacoes', AprovacaoController.listar);
router.get('/aprovacoes/:id', AprovacaoController.buscar);
router.patch('/aprovacoes/:id', AprovacaoController.decidir);

export default router;
