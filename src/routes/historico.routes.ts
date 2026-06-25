import { Router } from 'express';
import { HistoricoViewController } from '../controllers/historico.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

// GET /historico/:tipo/:id — exibe o histórico do parceiro ou fornecedor selecionado
// Exemplo: /historico/parceiro/5   ou   /historico/fornecedores/12
router.get('/historico/:tipo/:id', requireAuth, HistoricoViewController.renderizarPagina);

export default router;