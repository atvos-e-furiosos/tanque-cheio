import express, { Application } from 'express';
import userRoutes from './routes/userRoutes';
import { errorHandler } from './middlewares/errorHandler';

// App isolado do server — supertest precisa do app sem `listen`
const app: Application = express();

app.use(express.json());

// Rotas
app.use(userRoutes);

// Middleware de erro SEMPRE por último
app.use(errorHandler);

export default app;
