import { Router } from 'express';
import { AprovacaoController } from '../controllers/aprovacao.controller';

const aprovacaoRoutes = Router();
const aprovacaoController = new AprovacaoController();

aprovacaoRoutes.get('/aprovacoes', aprovacaoController.listar);
aprovacaoRoutes.put('/aprovacoes/:id', aprovacaoController.processar);

export default aprovacaoRoutes;
