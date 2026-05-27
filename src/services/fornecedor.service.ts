import { ConflictError, ValidationError } from '../errors/AppError';
import {
  CreateFornecedorInput,
  CreateFornecedorRequest,
  Fornecedor,
  PublicFornecedor
} from '../models/Fornecedor';
import { FornecedorRepository } from '../repositories/fornecedor.repository';
import { SistemaLogService } from './SistemaLogService';


export class FornecedorService {
  constructor(
    private readonly fornecedorRepository: FornecedorRepository,
    private readonly sistemaLogService: SistemaLogService = new SistemaLogService()
  ) {}


  async cadastrarFornecedor(payload: CreateFornecedorRequest): Promise<PublicFornecedor> {
    console.log('[Service] FornecedorService.cadastrarFornecedor');


    const data = this.validarDados(payload);


    const fornecedorExistente = await this.fornecedorRepository.findByCnpj(data.cnpj);
    if (fornecedorExistente) {
      throw new ConflictError('Já existe fornecedor cadastrado com este CNPJ.');
    }


    const fornecedor = await this.fornecedorRepository.save(data);


    void this.sistemaLogService
      .registrarCadastro({
        timestamp: new Date(),
        usuario: this.normalizarUsuario(payload.usuarioId),
        fornecedor: {
          id: fornecedor.id,
          nome: fornecedor.nome,
          cnpj: fornecedor.cnpj
        }
      })
      .catch((error) => {
        console.error('[SistemaLog] Falha não bloqueante ao registrar cadastro:', error);
      });


    return this.toPublicFornecedor(fornecedor);
  }


  async listarFornecedores(): Promise<PublicFornecedor[]> {
    console.log('[Service] FornecedorService.listarFornecedores');


    const fornecedores = await this.fornecedorRepository.findAll();
    return fornecedores.map((fornecedor) => this.toPublicFornecedor(fornecedor));
  }


  private validarDados(payload: CreateFornecedorRequest): CreateFornecedorInput {
    const nome = this.validarStringObrigatoria(payload.nome, 'nome');
    const cnpj = this.normalizarCnpj(this.validarStringObrigatoria(payload.cnpj, 'cnpj'));
    const email = this.validarStringObrigatoria(payload.email, 'email').toLowerCase();
    const telefone = this.validarStringOpcional(payload.telefone);
    const endereco = this.validarStringOpcional(payload.endereco);


    if (nome.trim().length < 3) {
      throw new ValidationError('O campo nome deve ter pelo menos 3 caracteres.');
    }


    if (!/^\d{14}$/.test(cnpj)) {
      throw new ValidationError('O campo cnpj deve conter exatamente 14 dígitos.');
    }


    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new ValidationError('O campo email deve conter um e-mail válido.');
    }


    return {
      nome: nome.trim(),
      cnpj,
      email,
      telefone,
      endereco
    };
  }


  private validarStringObrigatoria(value: unknown, field: string): string {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new ValidationError(`O campo ${field} é obrigatório.`);
    }


    return value;
  }


  private validarStringOpcional(value: unknown): string | null {
    if (value === undefined || value === null || value === '') {
      return null;
    }


    if (typeof value !== 'string') {
      throw new ValidationError('Campos opcionais devem ser strings quando informados.');
    }


    return value.trim().length > 0 ? value.trim() : null;
  }


  private normalizarCnpj(cnpj: string): string {
    return cnpj.replace(/\D/g, '');
  }


  private normalizarUsuario(usuarioId: unknown): string {
    if (typeof usuarioId === 'string' && usuarioId.trim().length > 0) {
      return usuarioId.trim();
    }


    return 'usuario-nao-identificado';
  }


  private toPublicFornecedor(fornecedor: Fornecedor): PublicFornecedor {
    return {
      id: fornecedor.id,
      nome: fornecedor.nome,
      cnpj: fornecedor.cnpj,
      email: fornecedor.email,
      telefone: fornecedor.telefone,
      endereco: fornecedor.endereco,
      created_at: fornecedor.created_at
    };
  }
}
