import { Router } from 'express';
import {
  FornecedorCrudController,
  ParceiroController,
} from '../controllers/entidade.controller';

const router = Router();

router.post('/parceiros', ParceiroController.cadastrar);
router.get('/parceiros', ParceiroController.listar);
router.put('/parceiros/:id', ParceiroController.atualizar);
router.delete('/parceiros/:id', ParceiroController.excluir);

router.post('/fornecedores', FornecedorCrudController.cadastrar);
router.get('/fornecedores', FornecedorCrudController.listar);
router.put('/fornecedores/:id', FornecedorCrudController.atualizar);
router.delete('/fornecedores/:id', FornecedorCrudController.excluir);

export default router;
