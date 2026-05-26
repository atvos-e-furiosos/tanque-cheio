import { Request, Response } from 'express';
import { ParceiroService } from '../services/parceiro.service';

export class ParceiroController {
    constructor(private parceiroService: ParceiroService) {}

    listar = async (req: Request, res: Response): Promise<void> => {
        console.log('[Controller] ParceiroController.listar');

        try{
            const parceiros = await this.parceiroService.listarParceiros();
            res.render('parceiros/index', { parceiros });
            console.log('[Controller] Parceiros listados com sucesso: \n' + parceiros);
        }
        catch(error){
            console.error('[Controller] Erro ao listar parceiros:', error);
            res.status(500).json({ message: 'Erro ao listar parceiros' });
        }
    }
}