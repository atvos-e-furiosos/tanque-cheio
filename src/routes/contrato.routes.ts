import { Router } from 'express';
import { ContratoController } from '../controllers/contrato.controller';

const router = Router();

router.get('/fornecedor/:id/contrato', ContratoController.buscar);
router.post('/fornecedor/:id/contrato', ContratoController.cadastrar);
router.patch('/fornecedor/:id/contrato', ContratoController.atualizar);
router.delete('/fornecedor/:id/contrato', ContratoController.excluir);

export default router;
