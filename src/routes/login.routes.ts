import { Router } from 'express';
import { LoginController } from '../controllers/login.controller';

const router = Router();

router.get('/login', LoginController.form);
router.post('/login', LoginController.loginPage);
router.post('/auth/login', LoginController.login);
router.get('/auth/validate', LoginController.validate);
router.post('/logout', LoginController.logout);

export default router;