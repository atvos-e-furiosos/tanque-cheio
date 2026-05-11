import { Router } from 'express';
import { AuthorController } from '../controllers/AuthorController';
import { requireAdmin } from '../helpers/session';

const router = Router();
const authorController = new AuthorController();

router.get('/authors', authorController.index);
router.get('/authors/create', requireAdmin, authorController.create);
router.post('/authors/create', requireAdmin, authorController.store);
router.get('/authors/:id', authorController.show);
router.get('/authors/:id/edit', requireAdmin, authorController.edit);
router.post('/authors/:id/update', requireAdmin, authorController.update);
router.get('/authors/:id/delete', requireAdmin, authorController.destroy);

export default router;
