import { Router } from 'express';
import {
  FornecedorCrudController,
  ParceiroController,
} from '../controllers/entidade.controller';

const router = Router();

router.put('/parceiros/:id', ParceiroController.atualizar);
router.delete('/parceiros/:id', ParceiroController.excluir);

router.put('/fornecedores/:id', FornecedorCrudController.atualizar);
router.delete('/fornecedores/:id', FornecedorCrudController.excluir);

export default router;
