import { query } from '../config/database';
import { BaseEntity, BaseRepository } from './BaseRepository';

export interface Sale extends BaseEntity {
  user_id: number;
  book_id: number;
  quantity: number;
  total_price: number;
  status: 'completed' | 'cancelled' | 'pending';
}

export interface SaleWithDetails extends Sale {
  user_name: string;
  user_email: string;
  book_title: string;
}

export class SaleRepository extends BaseRepository<Sale> {
  constructor() {
    super('sales');
  }

  async findByUserId(userId: number): Promise<Sale[]> {
    const result = await query('SELECT id, user_id, book_id, quantity, total_price, status, created_at, updated_at FROM sales WHERE user_id = $1', [userId]);
    return result.rows as Sale[];
  }

  async findByBookId(bookId: number): Promise<Sale[]> {
    const result = await query('SELECT id, user_id, book_id, quantity, total_price, status, created_at, updated_at FROM sales WHERE book_id = $1', [bookId]);
    return result.rows as Sale[];
  }

  async findAllWithDetails(): Promise<SaleWithDetails[]> {
    const result = await query(`
      SELECT s.id, s.user_id, s.book_id, s.quantity, s.total_price, s.status, s.created_at, s.updated_at, u.name as user_name, u.email as user_email, b.title as book_title
      FROM sales s
      INNER JOIN users u ON s.user_id = u.id
      INNER JOIN books b ON s.book_id = b.id
      ORDER BY s.created_at DESC
    `);
    return result.rows as SaleWithDetails[];
  }

  async findSalesByDateRange(startDate: Date, endDate: Date): Promise<SaleWithDetails[]> {
    const result = await query(`
      SELECT s.id, s.user_id, s.book_id, s.quantity, s.total_price, s.status, s.created_at, s.updated_at, u.name as user_name, u.email as user_email, b.title as book_title
      FROM sales s
      INNER JOIN users u ON s.user_id = u.id
      INNER JOIN books b ON s.book_id = b.id
      WHERE s.created_at BETWEEN $1 AND $2
      ORDER BY s.created_at DESC
    `, [startDate, endDate]);
    return result.rows as SaleWithDetails[];
  }

  async getTotalSales(): Promise<number> {
    const result = await query('SELECT COALESCE(SUM(total_price), 0) as total FROM sales WHERE status = $1', ['completed']);
    return parseFloat(result.rows[0].total);
  }
}
