import express from 'express';
import { aprovacaoRoutes } from './routes/aprovacaoRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(express.json());
app.use(aprovacaoRoutes);
app.use(errorHandler);

export { app };
