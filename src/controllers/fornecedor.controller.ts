import { Request, Response } from 'express';
import { AppError } from '../errors/AppError';
import { FornecedorService } from '../services/fornecedor.service';


export class FornecedorController {
  constructor(private readonly fornecedorService: FornecedorService) {}


  async create(req: Request, res: Response): Promise<Response> {
    console.log('[Controller] FornecedorController.create');


    try {
      const fornecedor = await this.fornecedorService.cadastrarFornecedor(req.body);


      return res.status(201).json({
        data: fornecedor
      });
    } catch (error) {
      return this.handleError(error, res);
    }
  }


  async list(req: Request, res: Response): Promise<Response | void> {
    console.log('[Controller] FornecedorController.list');


    try {
      const fornecedores = await this.fornecedorService.listarFornecedores();


      const acceptHeader = req.headers.accept ?? '';
      if (acceptHeader.includes('text/html')) {
        return res.render('fornecedores/index', { fornecedores });
      }


      return res.status(200).json({ data: fornecedores });
    } catch (error) {
      return this.handleError(error, res);
    }
  }


  private handleError(error: unknown, res: Response): Response {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        error: error.message,
        code: error.code
      });
    }


    console.error('[Controller] Erro inesperado:', error);


    return res.status(500).json({
      error: 'Erro interno do servidor.',
      code: 'INTERNAL_SERVER_ERROR'
    });
  }
}
