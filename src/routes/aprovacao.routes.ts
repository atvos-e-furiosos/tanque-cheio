import { Router } from 'express';
import { AprovacaoController } from '../controllers/aprovacao.controller';
import { isAdmin } from '../middlewares/auth.middleware';

const aprovacaoRoutes = Router();
const aprovacaoController = new AprovacaoController();

aprovacaoRoutes.get('/aprovacoes', isAdmin, aprovacaoController.listar);
aprovacaoRoutes.put('/aprovacoes/:id', isAdmin, aprovacaoController.processar);

export default aprovacaoRoutes;
