import { Router } from 'express';
import { BookController } from '../controllers/BookController';
import { requireAdmin } from '../helpers/session';

const router = Router();
const bookController = new BookController();

router.get('/books', bookController.index);
router.get('/books/create', requireAdmin, bookController.create);
router.post('/books/create', requireAdmin, bookController.store);
router.get('/books/:id', bookController.show);
router.get('/books/:id/edit', requireAdmin, bookController.edit);
router.post('/books/:id/update', requireAdmin, bookController.update);
router.get('/books/:id/delete', requireAdmin, bookController.destroy);

export default router;
