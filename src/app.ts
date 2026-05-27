import express from 'express';
import path from 'path';
import aprovacaoRoutes from './routes/aprovacao.routes';
import auditoriaRoutes from './routes/auditoria.routes';
import contratoRoutes from './routes/contrato.routes';
import dashboardRoutes from './routes/dashboard.routes';
import fornecedorConsultaRoutes from './routes/fornecedor.routes';
import parceiroRoutes from './routes/parceiro.routes';
import loginRoutes from './routes/login.routes';
import entidadeRoutes from './routes/entidade.routes';
import interacaoRoutes from './routes/interacao.routes';
import notificacaoRoutes from './routes/notificacao.routes';
import relatorioRoutes from './routes/relatorio.routes';
import userRoutes from './routes/userRoutes';
import loginRoutes from './routes/login.routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// 1. Diz ao Express qual engine usar para qualquer res.render(...)
app.set('view engine', 'ejs');

// 2. Diretório base dos templates (.ejs)
app.set('views', path.join(__dirname, 'views'));

// 3. Body parser para forms tradicionais (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 4. Static files (CSS, JS, imagens em /public)
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (_req, res) => {
  res.render('home');
});

app.use(aprovacaoRoutes);
app.use(contratoRoutes);
app.use(entidadeRoutes);
app.use(interacaoRoutes);
app.use(auditoriaRoutes);
app.use(dashboardRoutes);
app.use(fornecedorConsultaRoutes);
app.use(parceiroRoutes);
app.use(loginRoutes);
app.use(relatorioRoutes);
app.use(notificacaoRoutes);
app.use(userRoutes);
app.use(loginRoutes);

app.use(errorHandler);

export { app };
