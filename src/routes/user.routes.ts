import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { requireAdmin } from '../helpers/session';

const router = Router();
const userController = new UserController();

router.get('/users', requireAdmin, userController.index);
router.get('/users/create', requireAdmin, userController.create);
router.post('/users/create', requireAdmin, userController.store);
router.get('/users/:id', requireAdmin, userController.show);
router.get('/users/:id/edit', requireAdmin, userController.edit);
router.post('/users/:id/update', requireAdmin, userController.update);
router.get('/users/:id/delete', requireAdmin, userController.destroy);

export default router;
