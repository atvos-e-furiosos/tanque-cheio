import { Router } from 'express';
import { AuditoriaController } from '../controllers/auditoria.controller';

const router = Router();

router.get(['/auditoria', '/historico/cadastros'], AuditoriaController.listar);

export default router;
