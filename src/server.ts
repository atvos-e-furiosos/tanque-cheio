import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import aprovacaoRoutes from './routes/aprovacao.routes';
import auditoriaRoutes from './routes/auditoria.routes';
import atualizaproducaoRoutes from './routes/atualizaproducao.routes';
import contratoApiRoutes from './routes/contrato.api.routes';
import contratoWebRoutes from './routes/contrato.web.routes';
import dashboardRoutes from './routes/dashboard.routes';
import entidadeRoutes from './routes/entidade.routes';
import interacaoRoutes from './routes/alteracao.routes';
import loginRoutes from './routes/login.routes';
import notificacaoRoutes from './routes/notificacao.routes';
import relatorioRoutes from './routes/relatorio.routes';
import userRoutes from './routes/user.routes';
import validacaoRoutes from './routes/validacao.routes';
import { errorHandler } from './helpers/error.handler';
import { optionalAuth, requireAuth } from './middlewares/auth.middleware';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'views', 'public')));

app.use(optionalAuth);
app.use(loginRoutes);

app.get('/', requireAuth, (_req, res) => {
  res.render('home');
});

app.use(requireAuth);
app.use(userRoutes);
app.use(entidadeRoutes);
app.use(interacaoRoutes);
app.use(auditoriaRoutes);
app.use(dashboardRoutes);
app.use(aprovacaoRoutes);
app.use(relatorioRoutes);
app.use(notificacaoRoutes);
app.use(contratoWebRoutes);
app.use(contratoApiRoutes);
app.use(atualizaproducaoRoutes);
app.use(validacaoRoutes);
app.use(errorHandler);

const port = Number(process.env.PORT ?? 3000);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
}

export { app };
