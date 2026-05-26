import { Router } from 'express';
import { ParceiroController } from '../controllers/parceiro.controller';
import { ParceiroService } from '../services/parceiro.service';
import { ParceiroRepository } from '../repositories/parceiro.repository';

const repo = new ParceiroRepository();
const service = new ParceiroService(repo);
const controller = new ParceiroController(service);

const router = Router();

router.get('/parceiros', async (req, res, next) => {
    controller.listar(req, res).catch(next);
});

export default router;