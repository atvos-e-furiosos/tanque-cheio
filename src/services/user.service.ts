import bcrypt from 'bcrypt';
import { UserRepository, UserRecord } from '../repositories/user.repository';

export class UserService {
  private repository = new UserRepository();

  async cadastrar(nome: string, email: string, senha_plana: string, perfil: string): Promise<UserRecord> {
    const userExists = await this.repository.findByEmail(email);
    if (userExists) {
      throw new Error('E-mail já cadastrado');
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(senha_plana, salt);
    // RN04: Novo usuário deve iniciar com status "pendente" até decisão de aprovação
    return this.repository.cadastrar(nome, email, hash, perfil, 'pendente');
  }

  async aprovarOuReprovar(id: number, status: string, userIdAprovador: number): Promise<UserRecord> {
    if (status !== 'ativo' && status !== 'reprovado') {
      throw new Error('Status inválido. Use "ativo" ou "reprovado".');
    }
    
    // Na vida real RN05: Apenas perfil de gerente pode aprovar/reprovar usuário pendente.
    // Assumimos que o userIdAprovador já teve permissão validada no Controller ou Middleware
    const updated = await this.repository.atualizarStatus(id, status);
    if (!updated) {
      throw new Error('Usuário não encontrado');
    }
    return updated;
  }
}
