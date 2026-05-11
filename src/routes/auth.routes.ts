import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';

const router = Router();
const authController = new AuthController();

router.get('/auth/login', authController.showLoginPage);
router.post('/auth/login', authController.login);
router.get('/auth/register', authController.showRegisterPage);
router.post('/auth/register', authController.register);
router.get('/auth/logout', authController.logout);

export default router;
