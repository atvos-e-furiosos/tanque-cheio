import { Router } from 'express';
import { AprovacaoController } from '../controllers/aprovacaoController';

const aprovacaoRoutes = Router();
const aprovacaoController = new AprovacaoController();

aprovacaoRoutes.patch('/aprovacoes/:id', aprovacaoController.processar);

export { aprovacaoRoutes };
