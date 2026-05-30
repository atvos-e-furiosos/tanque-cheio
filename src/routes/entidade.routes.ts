import { Router } from 'express';
import {
  FornecedorCrudController,
  ParceiroController,
} from '../controllers/entidade.controller';

const router = Router();

router.post('/parceiros', ParceiroController.cadastrar);
router.post('/fornecedores', FornecedorCrudController.cadastrar);

router.get('/parceiros', ParceiroController.listar);
router.get('/fornecedores', FornecedorCrudController.listar);

router.put('/parceiros/:id', ParceiroController.atualizar);
router.put('/fornecedores/:id', FornecedorCrudController.atualizar);

router.delete('/parceiros/:id', ParceiroController.excluir);
router.delete('/fornecedores/:id', FornecedorCrudController.excluir);

export default router;
