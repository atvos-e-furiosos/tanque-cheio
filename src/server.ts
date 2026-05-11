import express, { Application, Request, Response } from 'express';
import session from 'express-session';
import pg from 'pg';
import connectPgSimple from 'connect-pg-simple';
import path from 'path';
import dotenv from 'dotenv';

import { sessionToLocals } from './helpers/session';
import {
  indexRoutes,
  authRoutes,
  bookRoutes,
  authorRoutes,
  userRoutes,
  saleRoutes,
} from './routes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const PgSessionStore = connectPgSimple(session);
const pool = new pg.Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'bookstore',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

app.use(
  session({
    store: new PgSessionStore({
      pool,
      tableName: 'sessions',
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

app.use(sessionToLocals);

app.use(indexRoutes);
app.use(authRoutes);
app.use(bookRoutes);
app.use(authorRoutes);
app.use(userRoutes);
app.use(saleRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).render('home/index', { books: [], error: 'Página não encontrada' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});

export default app;
