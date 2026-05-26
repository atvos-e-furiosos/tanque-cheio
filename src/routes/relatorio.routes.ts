import { Router } from 'express';
import { RelatorioController } from '../controllers/relatorio.controller';

const router = Router();

router.get('/relatorios', RelatorioController.resumo);
router.post('/relatorios/export', RelatorioController.exportar);

export default router;
