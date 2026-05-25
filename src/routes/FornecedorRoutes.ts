import { Router } from 'express';
import { FornecedorController } from '../controllers/FornecedorController';
import { FornecedorRepository } from '../repositories/FornecedorRepository';
import { FornecedorService } from '../services/FornecedorService';
import { SistemaLogService } from '../services/SistemaLogService';


const fornecedorRoutes = Router();


const fornecedorRepository = new FornecedorRepository();
const sistemaLogService = new SistemaLogService();
const fornecedorService = new FornecedorService(fornecedorRepository, sistemaLogService);
const fornecedorController = new FornecedorController(fornecedorService);


fornecedorRoutes.use((req, _res, next) => {
  console.log(`[Route] ${req.method} ${req.originalUrl}`);
  next();
});


fornecedorRoutes.get('/', fornecedorController.list.bind(fornecedorController));
fornecedorRoutes.get('/new', (_req, res) => res.render('fornecedores/new'));
fornecedorRoutes.post('/', fornecedorController.create.bind(fornecedorController));


export default fornecedorRoutes;
