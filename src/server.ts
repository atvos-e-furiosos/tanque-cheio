import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import aprovacaoRoutes from './routes/aprovacao.routes';
import auditoriaRoutes from './routes/auditoria.routes';
import contratoRoutes from './routes/contrato.routes';
import dashboardRoutes from './routes/dashboard.routes';
import entidadeRoutes from './routes/entidade.routes';
import interacaoRoutes from './routes/alteracao.routes';
import loginRoutes from './routes/login.routes';
import notificacaoRoutes from './routes/notificacao.routes';
import relatorioRoutes from './routes/relatorio.routes';
import userRoutes from './routes/user.routes';
import { errorHandler } from './helpers/error.handler';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'views', 'public')));

app.get('/', (_req, res) => {
  res.render('home');
});

app.use(aprovacaoRoutes);
app.use(contratoRoutes);
app.use(entidadeRoutes);
app.use(interacaoRoutes);
app.use(auditoriaRoutes);
app.use(dashboardRoutes);
app.use(loginRoutes);
app.use(userRoutes);
app.use(relatorioRoutes);
app.use(notificacaoRoutes);
app.use(errorHandler);

const port = Number(process.env.PORT ?? 3000);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
}

export { app };
