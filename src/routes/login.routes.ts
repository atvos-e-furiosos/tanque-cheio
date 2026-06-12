import { Router } from 'express';
import { LoginController } from '../controllers/login.controller';
import { WebController } from '../controllers/web.controller';

const router = Router();

router.post('/auth/login', WebController.login);
router.get('/auth/validate', LoginController.validate);
router.post('/logout', LoginController.logout);

router.get('/login', WebController.loginPage);
router.post('/login', WebController.login);
router.post('/logout', WebController.logout);
router.get('/novo-cadastro', WebController.novoCadastro);
router.post('/novo-cadastro', WebController.cadastrar);

router.get('/auth/login', (req, res) => {
    res.render('login');
});
router.get('/inicio', (req, res) => {
    res.render('inicio');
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

router.get('/novo-cadastro', (req, res) => {
    res.render('novo-cadastro');
});
import { EntidadeRepository, EntidadeTipo } from '../repositories/entidade.repository';

router.get('/consulta', async (req, res) => {
    const busca = req.query.busca as string;
    const tipoQuery = req.query.tipo as string;
    const ufQuery = req.query.uf as string;
    const statusQuery = req.query.status as string;
    const realizouBusca = typeof busca !== 'undefined' || typeof tipoQuery !== 'undefined' || typeof ufQuery !== 'undefined' || typeof statusQuery !== 'undefined';
    
    const buscaValor = busca || '';
    const tipoValor = tipoQuery || 'todos';

    try {
        let entidadesCarregadas: any[] = [];
        
        const filtros: Record<string, unknown> = {};
        if (ufQuery) filtros.estado = ufQuery;
        if (statusQuery) filtros.status = statusQuery;

        if (realizouBusca) {
            if (tipoValor === 'todos') {
                const parceiros = await EntidadeRepository.listar('parceiro', filtros, buscaValor);
                const fornecedores = await EntidadeRepository.listar('fornecedores', filtros, buscaValor);
                
                entidadesCarregadas = [
                    ...parceiros.map(p => ({ ...p, tipoCadastro: 'parceiro' })),
                    ...fornecedores.map(f => ({ ...f, tipoCadastro: 'fornecedores' }))
                ];
            } else {
                const dados = await EntidadeRepository.listar(tipoValor as EntidadeTipo, filtros, buscaValor);
                entidadesCarregadas = dados.map(d => ({ ...d, tipoCadastro: tipoValor }));
            }
        }

        res.render('consulta/index', {
            tipo: tipoValor,
            busca: buscaValor,
            uf: ufQuery || '',
            status: statusQuery || '',
            entidades: entidadesCarregadas,
            realizouBusca: realizouBusca,
            formatDate: (date: string | Date | undefined | null) => date ? new Date(date).toLocaleDateString('pt-BR') : '-'
        });
    } catch (error) {
        console.error("Erro ao buscar registros da consulta:", error);
        res.render('consulta/index', {
            tipo: tipoValor,
            busca: buscaValor,
            uf: ufQuery || '',
            status: statusQuery || '',
            entidades: [],
            realizouBusca: realizouBusca,
            formatDate: (date: string | Date | undefined | null) => date ? new Date(date).toLocaleDateString('pt-BR') : '-'
        });
    }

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
