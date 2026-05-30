import { Router } from 'express';
import { AtualizaproducaoController } from '../controllers/atualizaproducao.controller';
import { atualizaproducaoRepository } from '../repositories/atualizaproducao.repository';
import { AtualizaproducaoService } from '../services/atualizaproducao.service';

const repo = new atualizaproducaoRepository();
const service = new AtualizaproducaoService(repo);
const controller = new AtualizaproducaoController(service);

const router = Router();

router.get('/atualizaproducao', (req, res, next) => {
  controller.listar(req, res).catch(next);
});

router.get('/atulizaproducao', (req, res, next) => {
  controller.listar(req, res).catch(next);
});

router.get('/atualizaproducao/novo', (req, res) => {
  controller.exibirForm(req, res);
});

router.post('/atualizaproducao', (req, res, next) => {
  controller.criar(req, res).catch(next);
});

router.put('/producao/:id', (req, res, next) => {
  controller.atualizar(req, res).catch(next);
});

router.put('/atualizaproducao/:id', (req, res, next) => {
  controller.atualizar(req, res).catch(next);
});

export default router;
