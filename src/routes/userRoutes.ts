import { Router } from 'express';
import { UserController } from '../controllers/userController';

const router = Router();

router.post('/usuarios', UserController.cadastrar);
router.patch('/usuarios/:id/aprovacao', UserController.aprovarOuReprovar);

export default router;
