import { Router } from 'express';
import { ContratoController } from '../controllers/contrato.controller';
import { ContratoService } from '../services/contrato.service';
import { AppError } from '../helpers/app.error';

const router = Router();

function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'Erro inesperado ao processar contrato';
}

function parseFornecedorIdParam(id: string): number | null {
  const fornecedorId = Number(id);
  return Number.isInteger(fornecedorId) && fornecedorId > 0 ? fornecedorId : null;
}

router.get('/contratos', async (req, res) => {
  const fornecedorIdQuery = typeof req.query.fornecedorId === 'string'
    ? req.query.fornecedorId
    : '';
  const fornecedorId = Number(fornecedorIdQuery);
  const success = typeof req.query.success === 'string' ? req.query.success : null;

  if (!fornecedorIdQuery) {
    return res.render('contratos/index', {
      contrato: null,
      fornecedorId: '',
      error: null,
      success,
    });
  }

  if (!Number.isInteger(fornecedorId) || fornecedorId <= 0) {
    return res.render('contratos/index', {
      contrato: null,
      fornecedorId: fornecedorIdQuery,
      error: 'Informe um ID de fornecedor válido.',
      success: null,
    });
  }

  try {
    const contrato = await ContratoService.buscarPorFornecedor(fornecedorId);
    return res.render('contratos/index', {
      contrato,
      fornecedorId: String(fornecedorId),
      error: null,
      success,
    });
  } catch (error) {
    return res.render('contratos/index', {
      contrato: null,
      fornecedorId: String(fornecedorId),
      error: getErrorMessage(error),
      success: null,
    });
  }
});

router.get('/contratos/fornecedor/:id/novo', (req, res) => {
  const fornecedorId = parseFornecedorIdParam(req.params.id);
  if (!fornecedorId) {
    return res.redirect('/contratos?fornecedorId=');
  }

  return res.render('contratos/form', {
    mode: 'create',
    fornecedorId,
    contrato: null,
    error: null,
  });
});

router.post('/contratos/fornecedor/:id', async (req, res) => {
  const fornecedorId = parseFornecedorIdParam(req.params.id);
  if (!fornecedorId) {
    return res.render('contratos/form', {
      mode: 'create',
      fornecedorId: req.params.id,
      contrato: req.body,
      error: 'Informe um ID de fornecedor válido.',
    });
  }

  try {
    await ContratoService.cadastrarContrato(fornecedorId, req.body);
    return res.redirect(`/contratos?fornecedorId=${fornecedorId}&success=cadastrado`);
  } catch (error) {
    return res.render('contratos/form', {
      mode: 'create',
      fornecedorId,
      contrato: req.body,
      error: getErrorMessage(error),
    });
  }
});

router.get('/contratos/fornecedor/:id/editar', async (req, res) => {
  const fornecedorId = parseFornecedorIdParam(req.params.id);
  if (!fornecedorId) {
    return res.redirect('/contratos?fornecedorId=');
  }

  try {
    const contrato = await ContratoService.buscarPorFornecedor(fornecedorId);
    return res.render('contratos/form', {
      mode: 'edit',
      fornecedorId,
      contrato,
      error: null,
    });
  } catch (error) {
    return res.render('contratos/index', {
      contrato: null,
      fornecedorId: String(fornecedorId),
      error: getErrorMessage(error),
      success: null,
    });
  }
});

router.put('/contratos/fornecedor/:id', async (req, res) => {
  const fornecedorId = parseFornecedorIdParam(req.params.id);
  if (!fornecedorId) {
    return res.render('contratos/form', {
      mode: 'edit',
      fornecedorId: req.params.id,
      contrato: req.body,
      error: 'Informe um ID de fornecedor válido.',
    });
  }

  try {
    await ContratoService.atualizarContrato(fornecedorId, req.body);
    return res.redirect(`/contratos?fornecedorId=${fornecedorId}&success=atualizado`);
  } catch (error) {
    return res.render('contratos/form', {
      mode: 'edit',
      fornecedorId,
      contrato: req.body,
      error: getErrorMessage(error),
    });
  }
});

router.put('/contratos/fornecedor/:id/inativar', async (req, res) => {
  const fornecedorId = parseFornecedorIdParam(req.params.id);
  if (!fornecedorId) {
    return res.redirect('/contratos?error=fornecedor-invalido');
  }

  try {
    await ContratoService.excluirContrato(fornecedorId);
    return res.redirect(`/contratos?fornecedorId=${fornecedorId}&success=inativado`);
  } catch (error) {
    return res.render('contratos/index', {
      contrato: null,
      fornecedorId: String(fornecedorId),
      error: getErrorMessage(error),
      success: null,
    });
  }
});

router.get('/api/fornecedores/:id/contrato', ContratoController.buscar);
router.post('/api/fornecedores/:id/contrato', ContratoController.cadastrar);
router.put('/api/fornecedores/:id/contrato', ContratoController.atualizar);
router.put('/api/fornecedores/:id/contrato/inativar', ContratoController.excluir);

export default router;
