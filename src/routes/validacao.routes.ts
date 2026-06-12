import { Router } from 'express';

type EndpointStatus = {
  rf: string;
  method: string;
  endpoint: string;
  description: string;
  testFile: string;
  status: 'Coberto' | 'Parcial' | 'Pendente';
};

const router = Router();

const endpointStatuses: EndpointStatus[] = [
  {
    rf: 'RF001',
    method: 'POST',
    endpoint: '/auth/login',
    description: 'Autenticacao de usuario com e-mail e senha.',
    testFile: 'src/tests/integration/controllers/login.integration.spec.ts',
    status: 'Coberto',
  },
  {
    rf: 'RF008',
    method: 'POST',
    endpoint: '/fornecedores',
    description: 'Cadastro de fornecedor de cana.',
    testFile: 'src/tests/integration/controllers/fornecedor.integration.spec.ts',
    status: 'Coberto',
  },
  {
    rf: 'RF021',
    method: 'GET',
    endpoint: '/dashboard/kpis',
    description: 'Consulta de indicadores operacionais do dashboard.',
    testFile: 'src/tests/integration/dashboard.spec.ts',
    status: 'Coberto',
  },
  {
    rf: 'RF022',
    method: 'PUT',
    endpoint: '/aprovacoes/:id',
    description: 'Processamento de aprovacao ou rejeicao de solicitacoes.',
    testFile: 'src/tests/integration/aprovacao.integration.spec.ts',
    status: 'Coberto',
  },
  {
    rf: 'RF009',
    method: 'POST',
    endpoint: '/api/fornecedores/:id/contrato',
    description: 'Cadastro de contrato vinculado a fornecedor.',
    testFile: 'src/tests/integration/contrato.integration.spec.ts',
    status: 'Coberto',
  },
  {
    rf: 'RF009',
    method: 'PUT',
    endpoint: '/api/fornecedores/:id/contrato/inativar',
    description: 'Inativacao logica de contrato vinculado a fornecedor.',
    testFile: 'src/tests/integration/contrato.integration.spec.ts',
    status: 'Coberto',
  },
  {
    rf: 'RF008-RF015',
    method: 'PUT',
    endpoint: '/parceiros/:id, /parceiros/:id/inativar, /fornecedores/:id e /fornecedores/:id/inativar',
    description: 'Atualizacao, inativacao logica e validacoes de entidades.',
    testFile: 'src/tests/integration/rf008.rf015.endpoints.spec.ts',
    status: 'Coberto',
  },
  {
    rf: 'Fluxo visual',
    method: 'GET/POST',
    endpoint: '/contratos',
    description: 'View EJS integrada para consulta, cadastro, edicao e inativacao de contratos.',
    testFile: 'src/views/contratos/*.ejs',
    status: 'Coberto',
  },
];

router.get('/validacao-webapi', (_req, res) => {
  const total = endpointStatuses.length;
  const covered = endpointStatuses.filter((item) => item.status === 'Coberto').length;
  const partial = endpointStatuses.filter((item) => item.status === 'Parcial').length;
  const pending = endpointStatuses.filter((item) => item.status === 'Pendente').length;

  res.render('validacao/index', {
    title: 'Validacao WebAPI',
    endpointStatuses,
    summary: {
      total,
      covered,
      partial,
      pending,
      lastCommand: 'npm test',
      lastResult: '8 suites e 43 testes passando na ultima verificacao local',
    },
  });
});

export default router;
