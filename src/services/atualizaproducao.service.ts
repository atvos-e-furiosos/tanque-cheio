import { atualizaproducaoRepository } from "../repositories/atualizaproducao.repository";
import {
  atualizaproducao,
  NovaAtualizadados,
  AtualizadadosAtualizar,
} from "../repositories/models/atualizaproducao.model";
import { registrarAtualizacao } from "./sistema.log.service";

export class AuthorizationError extends Error {
  message: string;

  constructor(msg: string) {
    super(msg);
    this.message = msg;
    this.name = "AuthorizationError";
    Object.setPrototypeOf(this, AuthorizationError.prototype);
  }
}

export class ValidationError extends Error {
  message: string;

  constructor(msg: string) {
    super(msg);
    this.message = msg;
    this.name = "ValidationError";
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

export interface Usuario {
  id: string;
  nome: string;
  perfil: "administrador" | "coordenador" | "operador";
}

export class AtualizaproducaoService {
  constructor(private readonly repo: atualizaproducaoRepository) {}

  async listar(): Promise<atualizaproducao[]> {
    return this.repo.findAll();
  }

  async cadastrar(data: NovaAtualizadados): Promise<atualizaproducao> {
    if (!data.quantidade || data.quantidade <= 0) {
      throw new Error("Quantidade deve ser maior que zero");
    }

    if (!data.status || !data.status.trim()) {
      throw new Error("Status e obrigatorio");
    }

    return this.repo.create(data);
  }

  async atualizar(
    usuario: Usuario | undefined,
    id: number,
    dados: AtualizadadosAtualizar,
  ): Promise<atualizaproducao> {
    if (!usuario) {
      throw new AuthorizationError("Usuario nao autenticado");
    }

    const perfil = String(usuario.perfil).toLowerCase();
    const perfisPermitidos = new Set(["administrador", "coordenador"]);

    if (!perfisPermitidos.has(perfil)) {
      throw new AuthorizationError("Usuario nao autorizado");
    }

    const camposProibidos = ["id", "created_at"];
    for (const campo of camposProibidos) {
      if (campo in dados) {
        throw new ValidationError(`Campo "${campo}" nao pode ser atualizado.`);
      }
    }

    if (Object.keys(dados).length === 0) {
      throw new ValidationError(
        "Payload invalido: nenhum campo para atualizar.",
      );
    }

    const result = await this.repo.update(id, dados);

    void registrarAtualizacao({
      timestamp: new Date(),
      usuario,
      id,
      payload: dados,
    }).catch(() => undefined);

    return result;
  }
}