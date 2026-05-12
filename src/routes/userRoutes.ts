import { Router } from 'express';
import { getUser } from '../controllers/userController';

const router = Router();

// GET /users/:id — endpoint mínimo da casca verde (Aula 5)
router.get('/users/:id', getUser);

export default router;
