import { Router } from 'express';
import { AuditoriaController } from '../controllers/auditoria.controller';

const router = Router();

router.get('/auditoria', AuditoriaController.listar);

export default router;
