import { Request, Response } from 'express';
import { FornecedorService } from '../services/fornecedor.service';

export class FornecedorController {
    constructor(private fornecedorService: FornecedorService) {}

    listar = async (req: Request, res: Response): Promise<void> => {
        throw new Error('Não implementado');
    }
}