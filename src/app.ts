import express from 'express';
import contratoRoutes from './routes/contrato.routes';
import { errorHandler } from './middlewares/errorHandler';

export const app = express();

// Middleware de log para todas as requisições
app.use((req, _res, next) => {
  console.log(`[SERVER] ${req.method} ${req.path} - Requisição recebida`);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.json({ ok: true, service: 'gerenciamento-contrato' });
});

app.use(contratoRoutes);

// Middleware de tratamento de erros (sempre por último)
app.use(errorHandler);
