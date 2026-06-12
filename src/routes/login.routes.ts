import { Router } from 'express';
import { LoginController } from '../controllers/login.controller';

const router = Router();

router.post('/auth/login', LoginController.login);
router.get('/auth/validate', LoginController.validate);


router.get('/auth/login', (req, res) => {
    res.render('login');
});
router.get('/inicio', (req, res) => {
    res.render('inicio');
});
router.get('/novo-cadastro', (req, res) => {
    res.render('novo-cadastro');
});
router.get('/notificacoes', (req, res) => {
    res.render('notificacoes');
});
router.get('/consulta', (req, res) => {
    // Assuming consulta loads parceiros or fornecedores, pointing to parceiros as default
    // or maybe the user meant fornecedores. We'll let it be fornecedores/index
    res.render('consulta');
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




export default router;
