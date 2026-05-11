import { Router } from 'express';
import { HomeController } from '../controllers/HomeController';
import { requireAdmin } from '../helpers/session';

const router = Router();
const homeController = new HomeController();

router.get('/', homeController.index);
router.get('/dashboard', requireAdmin, homeController.dashboard);

export default router;
