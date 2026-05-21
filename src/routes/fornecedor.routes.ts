import { Router } from 'express';
import { pool } from '../config/database';
import { FornecedorController } from '../controllers/forncedor.controller';
import { FornecedorService } from '../services/fornecedor.service';
import { FornecedorRepository } from '../repositories/fornecedor.repository';

const repo = new FornecedorRepository();
const service = new FornecedorService(repo);
const controller = new FornecedorController(service);

const router = Router();

router.get('/fornecedores', async (req, res, next) => {
    controller.listar(req, res).catch(next);
});

export default router;