import { Request, Response } from 'express';
import { FornecedorService } from '../services/fornecedor.service';

export class FornecedorController {
    constructor(private fornecedorService: FornecedorService) {}

    listar = async (req: Request, res: Response): Promise<void> => {

        try{
            const fornecedores = await this.fornecedorService.listarFornecedores();
            res.render('fornecedores/index', { fornecedores });
            console.log('Fornecedores listados com sucesso: \n' + fornecedores);
        }
        catch(error){
            console.error('Erro ao listar fornecedores:', error);
            res.status(500).json({ message: 'Erro ao listar fornecedores' });
        }
    }
}