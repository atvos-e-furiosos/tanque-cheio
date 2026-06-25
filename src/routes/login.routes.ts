import { Router } from 'express';
import { LoginController } from '../controllers/login.controller';
import { WebController } from '../controllers/web.controller';

const router = Router();

router.post('/auth/login', LoginController.login);
router.get('/auth/validate', LoginController.validate);
router.post('/auth/logout', LoginController.logout);

router.get('/login', WebController.loginPage);
router.post('/login', WebController.login);
router.post('/logout', WebController.logout);
router.get('/inicio', WebController.inicio);
router.get('/perfil', WebController.perfil);
router.get('/notificacoes', WebController.notificacoes);
router.post('/notificacoes/:id/lida', WebController.marcarNotificacaoLida);
router.post('/notificacoes/lidas', WebController.marcarTodasNotificacoesLidas);
router.get('/novo-cadastro', WebController.novoCadastro);
router.post('/novo-cadastro', WebController.cadastrar);
router.get('/consulta', WebController.consulta);
router.get('/visualizacao/:tipo/:id', WebController.visualizacao);
router.get('/historico/:tipo/:id', WebController.historico);
router.get('/editar/:tipo/:id', WebController.editar);
router.post('/editar/:tipo/:id', WebController.atualizar);
router.post('/excluir/:tipo/:id', WebController.excluir);
router.get('/solicitacoes', WebController.solicitacoes);
router.get('/solicitacoes/:id', WebController.avaliarSolicitacao);
router.post('/solicitacoes/:id/processar', WebController.processarSolicitacao);

export default router;
