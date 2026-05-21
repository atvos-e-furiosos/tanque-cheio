import { Router } from 'express';
import { atualizaproducaoRepository } from '../repositories/atualizaproducao.repository';
import { AtualizaproducaoController } from '../controllers/atualizaproducao.controller';
import { AtualizaproducaoService } from '../services/atualizaproducao.service';

const repo = new atualizaproducaoRepository();
const service = new AtualizaproducaoService(repo);
const controller = new AtualizaproducaoController(service);

const router = Router();

router.get('/atulizaproducao', (req, res, next) => {
  console.log('[ROUTE] GET /atualizaproducao - Requisição recebida');
  controller.listar(req, res).catch(next);
});

router.get('/atualizaproducao/novo', (req, res, next) => {
  console.log('[ROUTE] GET /atualizaproducao/novo - Requisição recebida');
  controller.exibirForm(req, res);
});

router.post('/atualizaproducao', (req, res, next) => {
  console.log('[ROUTE] POST /atualizaproducao - Requisição recebida', { body: req.body });
  controller.criar(req, res).catch(next);
});

router.put('/producao/:id', (req, res, next) => {
  console.log('[ROUTE] PUT /producao/:id - Requisicao recebida', { params: req.params, body: req.body });
  controller.atualizar(req, res).catch(next);
});

router.put('/atualizaproducao/:id', (req, res, next) => {
  console.log('[ROUTE] PUT /atualizaproducao/:id - Requisicao recebida', { params: req.params, body: req.body });
  controller.atualizar(req, res).catch(next);
});

export default router;
