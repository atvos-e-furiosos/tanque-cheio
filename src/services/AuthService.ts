import { UserRepository, User } from '../repositories/UserRepository';
import { hashPassword, comparePassword, isValidPassword } from '../helpers/encryption';
import { isValidEmail } from '../helpers/validation';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'customer';
}

export interface LoginInput {
  email: string;
  password: string;
}

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async register(input: RegisterInput): Promise<{ success: boolean; user?: User; error?: string }> {
    if (!isValidEmail(input.email)) {
      return { success: false, error: 'E-mail inválido' };
    }

    if (!isValidPassword(input.password)) {
      return { success: false, error: 'A senha deve ter pelo menos 6 caracteres' };
    }

    if (!input.name.trim()) {
      return { success: false, error: 'Nome é obrigatório' };
    }

    const existingUser = await this.userRepository.findByEmail(input.email);
    if (existingUser) {
      return { success: false, error: 'E-mail já cadastrado' };
    }

    const passwordHash = await hashPassword(input.password);

    try {
      const user = await this.userRepository.create({
        name: input.name.trim(),
        email: input.email.toLowerCase(),
        password_hash: passwordHash,
        role: input.role || 'customer',
        is_active: true,
      });

      return { success: true, user };
    } catch (error) {
      return { success: false, error: 'Erro ao criar usuário' };
    }
  }

  async login(input: LoginInput): Promise<{ success: boolean; user?: User; error?: string }> {
    if (!isValidEmail(input.email)) {
      return { success: false, error: 'E-mail inválido' };
    }

    const user = await this.userRepository.findByEmail(input.email.toLowerCase());
    if (!user) {
      return { success: false, error: 'E-mail ou senha inválidos' };
    }

    if (!user.is_active) {
      return { success: false, error: 'Usuário inativo' };
    }

    const isValid = await comparePassword(input.password, user.password_hash);
    if (!isValid) {
      return { success: false, error: 'E-mail ou senha inválidos' };
    }

    return { success: true, user };
  }

  async updatePassword(
    userId: number,
    currentPassword: string,
    newPassword: string
  ): Promise<{ success: boolean; error?: string }> {
    if (!isValidPassword(newPassword)) {
      return { success: false, error: 'A nova senha deve ter pelo menos 6 caracteres' };
    }

    const user = await this.userRepository.findById(userId);
    if (!user) {
      return { success: false, error: 'Usuário não encontrado' };
    }

    const isValid = await comparePassword(currentPassword, user.password_hash);
    if (!isValid) {
      return { success: false, error: 'Senha atual inválida' };
    }

    const passwordHash = await hashPassword(newPassword);
    await this.userRepository.update(userId, { password_hash: passwordHash });

    return { success: true };
  }
}
