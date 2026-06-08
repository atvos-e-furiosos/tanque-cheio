import { Router } from 'express';
import contratoApiRoutes from './contrato.api.routes';
import contratoWebRoutes from './contrato.web.routes';

const router = Router();

router.use(contratoWebRoutes);
router.use(contratoApiRoutes);

export default router;