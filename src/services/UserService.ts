import { UserRepository, User } from '../repositories/UserRepository';
import { hashPassword } from '../helpers/encryption';
import { isValidEmail, isNotEmpty, sanitizeString } from '../helpers/validation';

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'customer';
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
  is_active?: boolean;
}

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async getAllUsers(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async getUserById(id: number): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  async createUser(input: CreateUserInput): Promise<{ success: boolean; user?: User; error?: string }> {
    if (!isValidEmail(input.email)) {
      return { success: false, error: 'E-mail inválido' };
    }

    if (!isNotEmpty(input.name)) {
      return { success: false, error: 'Nome é obrigatório' };
    }

    const existingUser = await this.userRepository.findByEmail(input.email);
    if (existingUser) {
      return { success: false, error: 'E-mail já cadastrado' };
    }

    const passwordHash = await hashPassword(input.password);

    try {
      const user = await this.userRepository.create({
        name: sanitizeString(input.name),
        email: input.email.toLowerCase(),
        password_hash: passwordHash,
        role: input.role,
        is_active: true,
      });

      return { success: true, user };
    } catch (error) {
      return { success: false, error: 'Erro ao criar usuário' };
    }
  }

  async updateUser(id: number, input: UpdateUserInput): Promise<{ success: boolean; user?: User; error?: string }> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      return { success: false, error: 'Usuário não encontrado' };
    }

    if (input.email && !isValidEmail(input.email)) {
      return { success: false, error: 'E-mail inválido' };
    }

    if (input.email && input.email.toLowerCase() !== user.email) {
      const existingUser = await this.userRepository.findByEmail(input.email.toLowerCase());
      if (existingUser && existingUser.id !== id) {
        return { success: false, error: 'E-mail já cadastrado' };
      }
    }

    const updateData: Partial<User> = {};
    if (input.name) updateData.name = sanitizeString(input.name);
    if (input.email) updateData.email = input.email.toLowerCase();
    if (input.is_active !== undefined) updateData.is_active = input.is_active;

    try {
      const updatedUser = await this.userRepository.update(id, updateData);
      return { success: true, user: updatedUser || undefined };
    } catch (error) {
      return { success: false, error: 'Erro ao atualizar usuário' };
    }
  }

  async deleteUser(id: number): Promise<{ success: boolean; error?: string }> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      return { success: false, error: 'Usuário não encontrado' };
    }

    try {
      await this.userRepository.delete(id);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Erro ao deletar usuário' };
    }
  }

  async getCustomers(): Promise<User[]> {
    return this.userRepository.findByRole('customer');
  }

  async getAdmins(): Promise<User[]> {
    return this.userRepository.findByRole('admin');
  }
}
