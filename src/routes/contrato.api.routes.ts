import { Router } from 'express';
import { ContratoController } from '../controllers/contrato.controller';

const router = Router();

router.get('/api/fornecedores/:id/contrato', ContratoController.buscar);
router.post('/api/fornecedores/:id/contrato', ContratoController.cadastrar);
router.patch('/api/fornecedores/:id/contrato', ContratoController.atualizar);
router.delete('/api/fornecedores/:id/contrato', ContratoController.excluir);

export default router;