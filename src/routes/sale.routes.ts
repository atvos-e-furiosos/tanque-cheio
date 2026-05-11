import { Router } from 'express';
import { SaleController } from '../controllers/SaleController';
import { requireAuth, requireAdmin } from '../helpers/session';

const router = Router();
const saleController = new SaleController();

router.get('/sales', requireAdmin, saleController.index);
router.get('/sales/create', requireAuth, saleController.create);
router.post('/sales/create', requireAuth, saleController.store);
router.get('/sales/:id', requireAdmin, saleController.show);
router.get('/sales/:id/cancel', requireAdmin, saleController.cancel);
router.get('/sales/my-sales', requireAuth, saleController.mySales);

export default router;
