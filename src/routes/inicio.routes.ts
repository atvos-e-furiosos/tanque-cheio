import { Router } from 'express';
import { LoginController } from '../controllers/login.controller';

const router = Router();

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
    res.render('consulta/index', {
        tipo: 'todos',
        entidades: [],
        formatDate: (date: string | Date) => new Date(date).toLocaleDateString('pt-BR')
    });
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
