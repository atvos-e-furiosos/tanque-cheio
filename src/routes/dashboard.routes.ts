import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { DashboardRepository } from '../repositories/dashboard.repository';
import { DashboardService } from '../services/dashboard.service';

const repo = new DashboardRepository();
const service = new DashboardService(repo);
const controller = new DashboardController(service);

const router = Router();

router.get('/dashboard', (req, res, next) => {
  controller.index(req, res).catch(next);
});

router.get('/dashboard/kpis', (req, res, next) => {
  controller.kpis(req, res).catch(next);
});

export default router;
