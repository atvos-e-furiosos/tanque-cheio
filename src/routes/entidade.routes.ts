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
router.get('/parceiros/:id', ParceiroController.obter);
router.get('/fornecedores/:id', FornecedorCrudController.obter);

router.put('/parceiros/:id', ParceiroController.atualizar);
router.put('/fornecedores/:id', FornecedorCrudController.atualizar);

router.put('/parceiros/:id/inativar', ParceiroController.excluir);
router.put('/fornecedores/:id/inativar', FornecedorCrudController.excluir);

router.get('/cadastros/parceiros', ParceiroController.listar);
router.get('/cadastros/fornecedores', FornecedorCrudController.listar);
router.get('/cadastros/parceiros/:id', ParceiroController.obter);
router.get('/cadastros/fornecedores/:id', FornecedorCrudController.obter);
router.put('/cadastros/parceiros/:id', ParceiroController.atualizar);
router.put('/cadastros/fornecedores/:id', FornecedorCrudController.atualizar);

export default router;
