import { query } from '../config/database';
import { BaseEntity, BaseRepository } from './BaseRepository';

export interface User extends BaseEntity {
  name: string;
  email: string;
  password_hash: string;
  role: 'admin' | 'customer';
  is_active: boolean;
}

export class UserRepository extends BaseRepository<User> {
  constructor() {
    super('users');
  }

  async findByEmail(email: string): Promise<User | null> {
    const result = await query('SELECT id, name, email, password_hash, role, is_active, created_at, updated_at FROM users WHERE email = $1', [email]);
    return result.rows[0] as User | null;
  }

  async findByRole(role: 'admin' | 'customer'): Promise<User[]> {
    const result = await query('SELECT id, name, email, password_hash, role, is_active, created_at, updated_at FROM users WHERE role = $1', [role]);
    return result.rows as User[];
  }
}
