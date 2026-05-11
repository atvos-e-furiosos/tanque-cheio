import { query } from '../config/database';
import { BaseEntity, BaseRepository } from './BaseRepository';

export interface Book extends BaseEntity {
  title: string;
  description: string;
  isbn: string;
  price: number;
  stock: number;
  author_id: number;
  is_available: boolean;
}

export interface BookWithAuthor extends Book {
  author_name: string;
}

export class BookRepository extends BaseRepository<Book> {
  constructor() {
    super('books');
  }

  async findByTitle(title: string): Promise<Book[]> {
    const result = await query('SELECT id, title, description, isbn, price, stock, author_id, is_available, created_at, updated_at FROM books WHERE title ILIKE $1', [`%${title}%`]);
    return result.rows as Book[];
  }

  async findByAuthorId(authorId: number): Promise<Book[]> {
    const result = await query('SELECT id, title, description, isbn, price, stock, author_id, is_available, created_at, updated_at FROM books WHERE author_id = $1', [authorId]);
    return result.rows as Book[];
  }

  async findAllWithAuthors(): Promise<BookWithAuthor[]> {
    const result = await query(`
      SELECT b.id, b.title, b.description, b.isbn, b.price, b.stock, b.author_id, b.is_available, b.created_at, b.updated_at, a.name as author_name
      FROM books b
      INNER JOIN authors a ON b.author_id = a.id
      ORDER BY b.id
    `);
    return result.rows as BookWithAuthor[];
  }

  async findByIdWithAuthor(id: number): Promise<BookWithAuthor | null> {
    const result = await query(`
      SELECT b.id, b.title, b.description, b.isbn, b.price, b.stock, b.author_id, b.is_available, b.created_at, b.updated_at, a.name as author_name
      FROM books b
      INNER JOIN authors a ON b.author_id = a.id
      WHERE b.id = $1
    `, [id]);
    return result.rows[0] as BookWithAuthor | null;
  }

  async updateStock(id: number, quantity: number): Promise<Book | null> {
    const result = await query(
      'UPDATE books SET stock = stock - $1, updated_at = NOW() WHERE id = $2 RETURNING id, title, description, isbn, price, stock, author_id, is_available, created_at, updated_at',
      [quantity, id]
    );
    return result.rows[0] as Book | null;
  }
}
