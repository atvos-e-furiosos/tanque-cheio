import { Request, Response } from 'express';
import { AtualizaproducaoService, AuthorizationError, ValidationError, Usuario } from '../services/atualizaproducao.service';

export class AtualizaproducaoController {
  constructor(private readonly service: AtualizaproducaoService) {}

  listar = async (_req: Request, res: Response): Promise<void> => {
    const registros = await this.service.listar();
    res.status(200).json(registros);
  };

  exibirForm = (_req: Request, res: Response): void => {
    res.status(200).json({ form: 'atualizaproducao' });
  };

  criar = async (req: Request, res: Response): Promise<void> => {
    try {
      const resultado = await this.service.cadastrar(req.body);
      res.status(201).json({ sucesso: true, data: resultado });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro inesperado';
      res.status(400).json({ erro: message });
    }
  };

  atualizar = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const usuario = this.extrairUsuario(req);
    const dados = req.body;

    if (!usuario) {
      res.status(401).json({ erro: 'Nao autenticado.' });
      return;
    }

    const idNum = parseInt(id as string, 10);
    if (isNaN(idNum) || idNum <= 0) {
      res.status(400).json({ erro: 'Parametro id invalido.' });
      return;
    }

    try {
      const resultado = await this.service.atualizar(usuario, idNum, dados);
      res.status(200).json({ sucesso: true, data: resultado });
    } catch (err) {
      if (err instanceof AuthorizationError) {
        res.status(403).json({ erro: err.message });
        return;
      }

      if (err instanceof ValidationError) {
        res.status(422).json({ erro: err.message });
        return;
      }

      res.status(500).json({ erro: 'Erro interno do servidor.' });
    }
  };

  private extrairUsuario(req: Request): Usuario | undefined {
    const usuario = (req as any).user as Usuario | undefined;

    if (usuario) {
      return usuario;
    }

    const id = req.header('x-usuario-id');
    const nome = req.header('x-usuario-nome');
    const perfil = req.header('x-usuario-perfil') as Usuario['perfil'] | undefined;

    if (!id || !nome || !perfil) {
      return undefined;
    }

    return { id, nome, perfil };
  }
}
