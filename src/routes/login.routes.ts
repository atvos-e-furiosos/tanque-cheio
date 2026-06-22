import { Router } from 'express';
import { LoginController } from '../controllers/login.controller';
import { WebController } from '../controllers/web.controller';

const router = Router();

router.post('/auth/login', LoginController.login);
router.get('/auth/validate', LoginController.validate);
router.post('/logout', LoginController.logout);

router.get('/login', WebController.loginPage);
router.post('/login', WebController.login);
router.post('/logout', WebController.logout);
router.get('/novo-cadastro', WebController.novoCadastro);
router.post('/novo-cadastro', WebController.cadastrar);
router.get('/consulta', WebController.consulta);
router.get('/editar/:tipo/:id', WebController.editar);
router.post('/editar/:tipo/:id', WebController.atualizar);
router.post('/excluir/:tipo/:id', WebController.excluir);

router.get('/auth/login', (req, res) => {
    res.render('login');
});
router.get('/inicio', (req, res) => {
    res.render('inicio');
});
router.get('/notificacoes', (req, res) => {
    res.render('notificacoes');
});
router.get('/contrato', (req, res) => {
    res.render('contrato');
});
router.get('/historico', (req, res) => {
    // Assuming there might be a historico folder, or just mapping to it
    res.render('historico');
});
router.get('/editar', (req, res) => {
    res.render('editar');
});
router.get('/admin', (req, res) => {
    res.render('admin');
});
router.get('/perfil', (req, res) => {
    res.render('perfil');
});
router.get('/solicitacoes', (req, res) => {
    res.render('solicitacoes');
});
router.get('/avaliar', (req, res) => {
    res.render('avaliar');
});



router.get('/notificacoes', (_req, res) => {
    res.render('notificacoes');
});
router.get('/contrato', (_req, res) => {
    res.render('contrato');
});
router.get('/historico', (_req, res) => {
    res.render('historico');
});
router.get('/admin', (_req, res) => {
    res.render('admin');
});
router.get('/solicitacoes', (_req, res) => {
    res.render('solicitacoes');
});
router.get('/avaliar', (_req, res) => {
    res.render('avaliar');
});

export default router;

