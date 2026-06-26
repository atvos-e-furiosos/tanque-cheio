import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { isAdmin } from '../middlewares/auth.middleware';

const router = Router();

router.post('/usuarios', UserController.cadastrar);
router.put('/usuarios/:id/aprovacao', isAdmin, UserController.aprovarOuReprovar);

export default router;
