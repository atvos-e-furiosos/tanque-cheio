import express from 'express';
import path from 'path';
import { aprovacaoRoutes } from './routes/aprovacaoRoutes';
import atualizaproducaoRoutes from './routes/atualizaproducao.routes';
import contratoRoutes from './routes/contrato.routes';
import dashboardRoutes from './routes/dashboard.routes';
import fornecedorRoutes from './routes/FornecedorRoutes';
import fornecedorConsultaRoutes from './routes/fornecedor.routes';
import parceiroRoutes from './routes/parceiro.routes';
import loginRoutes from './routes/login.routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use((req, _res, next) => {
  console.log(`[SERVER] ${req.method} ${req.path} - Requisicao recebida`);
  next();
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.redirect('/parceiros');
});

app.use(aprovacaoRoutes);
app.use(contratoRoutes);
app.use(loginRoutes);
app.use(atualizaproducaoRoutes);
app.use(dashboardRoutes);
app.use('/fornecedores', fornecedorRoutes);
app.use(fornecedorConsultaRoutes);
app.use(parceiroRoutes);
app.use(errorHandler);

export { app };
