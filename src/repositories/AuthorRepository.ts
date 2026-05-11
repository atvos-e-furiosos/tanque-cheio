import { query } from '../config/database';
import { BaseEntity, BaseRepository } from './BaseRepository';

export interface Author extends BaseEntity {
  name: string;
  biography: string;
  nationality: string;
  birth_date: Date;
}

export class AuthorRepository extends BaseRepository<Author> {
  constructor() {
    super('authors');
  }

  async findByName(name: string): Promise<Author | null> {
    const result = await query('SELECT id, name, biography, nationality, birth_date, created_at, updated_at FROM authors WHERE name ILIKE $1', [`%${name}%`]);
    return result.rows[0] as Author | null;
  }

  async findByNationality(nationality: string): Promise<Author[]> {
    const result = await query('SELECT id, name, biography, nationality, birth_date, created_at, updated_at FROM authors WHERE nationality ILIKE $1', [`%${nationality}%`]);
    return result.rows as Author[];
  }
}
