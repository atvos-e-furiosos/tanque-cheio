import bcrypt from 'bcrypt';
import { UserRepository, UserRecord } from '../repositories/user.repository';

const PERFIS_PERMITIDOS = new Set(['administrador', 'coordenador', 'operador']);

export class UserService {
  private repository = new UserRepository();

  async cadastrar(nome: string, email: string, senha_plana: string, perfil: string): Promise<UserRecord> {
    const perfilNormalizado = perfil.trim().toLowerCase();
    if (!PERFIS_PERMITIDOS.has(perfilNormalizado)) {
      throw new Error('Perfil invalido. Use administrador, coordenador ou operador.');
    }

    const userExists = await this.repository.findByEmail(email);
    if (userExists) {
      throw new Error('E-mail já cadastrado');
    }

    const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS ?? 10);
    const salt = await bcrypt.genSalt(saltRounds);
    const hash = await bcrypt.hash(senha_plana, salt);
    // RN04: Novo usuário deve iniciar com status "pendente" até decisão de aprovação
    return this.repository.cadastrar(nome, email, hash, perfilNormalizado, 'pendente');
  }

  async aprovarOuReprovar(id: number, status: string, userIdAprovador: number): Promise<UserRecord> {
    if (status !== 'ativo' && status !== 'reprovado') {
      throw new Error('Status inválido. Use "ativo" ou "reprovado".');
    }
    
    // RN05: Apenas perfil administrador deve aprovar/reprovar usuario pendente.
    // Assumimos que o userIdAprovador já teve permissão validada no Controller ou Middleware
    const updated = await this.repository.atualizarStatus(id, status);
    if (!updated) {
      throw new Error('Usuário não encontrado');
    }
    return updated;
  }
}
