import { Router } from 'express';
import { LoginController } from '../controllers/login.controller';

const router = Router();

router.post('/auth/login', LoginController.login);
router.get('/auth/validate', LoginController.validate);
router.post('/logout', LoginController.logout);

export default router;
