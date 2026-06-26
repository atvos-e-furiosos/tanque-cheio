import dotenv from 'dotenv';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import aprovacaoRoutes from './routes/aprovacao.routes';
import auditoriaRoutes from './routes/auditoria.routes';
import atualizaproducaoRoutes from './routes/atualizaproducao.routes';
import contratoRoutes from './routes/contrato.routes';
import dashboardRoutes from './routes/dashboard.routes';
import entidadeRoutes from './routes/entidade.routes';
import interacaoRoutes from './routes/alteracao.routes';
import loginRoutes from './routes/login.routes';
import notificacaoRoutes from './routes/notificacao.routes';
import relatorioRoutes from './routes/relatorio.routes';
import userRoutes from './routes/user.routes';
import validacaoRoutes from './routes/validacao.routes';
import historicoRoutes from './routes/historico.routes';
import { errorHandler } from './helpers/error.handler';
import { requireAuth } from './middlewares/auth.middleware';
import { UserController } from './controllers/user.controller';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), '..', '.env') });

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(helmet({ contentSecurityPolicy: false }));

const loginLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { erro: 'Muitas tentativas de login. Tente novamente em 1 minuto.' },
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'views', 'public')));

app.use((req, _res, next) => {
  const method = typeof req.body?._method === 'string'
    ? req.body._method.toUpperCase()
    : '';

  if (req.method === 'POST' && method === 'PUT') {
    req.method = method;
    delete req.body._method;
  }

  next();
});

app.get('/', (_req, res) => {
  res.redirect('/inicio');
});

app.post('/login', loginLimiter);
app.post('/auth/login', loginLimiter);
app.use(loginRoutes);
app.post('/usuarios', UserController.cadastrar);
app.use(requireAuth);
app.use(userRoutes);
app.use(entidadeRoutes);
app.use(interacaoRoutes);
app.use(auditoriaRoutes);
app.use(dashboardRoutes);
app.use(aprovacaoRoutes);
app.use(relatorioRoutes);
app.use(notificacaoRoutes);
app.use(contratoRoutes);
app.use(atualizaproducaoRoutes);
app.use(validacaoRoutes);
app.use(historicoRoutes);
app.use(errorHandler);

const port = Number(process.env.PORT ?? 3000);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
}

export { app };
