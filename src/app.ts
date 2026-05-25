<<<<<<< HEAD
import express from 'express';
import contratoRoutes from './routes/contrato.routes';
import { errorHandler } from './middlewares/errorHandler';
import path from 'path';
import fazendaRoutes from './routes/fazenda.routes';
import loginRoutes from './routes/login.routes';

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

app.get('/', (_req, res) => res.redirect('/fazendas/novo'));
app.use(fazendaRoutes);
app.use(loginRoutes);
=======
>>>>>>> parent of 04d4d10 (Merge branch 'feat/testes-automatizados-ponderada' into 'main')
