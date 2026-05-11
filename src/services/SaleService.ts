import { SaleRepository, Sale, SaleWithDetails } from '../repositories/SaleRepository';
import { BookRepository } from '../repositories/BookRepository';
import { isPositiveNumber } from '../helpers/validation';
import { formatCurrency } from '../helpers/validation';

export interface CreateSaleInput {
  user_id: number;
  book_id: number;
  quantity: number;
}

export class SaleService {
  private saleRepository: SaleRepository;
  private bookRepository: BookRepository;

  constructor() {
    this.saleRepository = new SaleRepository();
    this.bookRepository = new BookRepository();
  }

  async getAllSales(): Promise<SaleWithDetails[]> {
    return this.saleRepository.findAllWithDetails();
  }

  async getSaleById(id: number): Promise<Sale | null> {
    return this.saleRepository.findById(id);
  }

  async getSalesByUser(userId: number): Promise<Sale[]> {
    return this.saleRepository.findByUserId(userId);
  }

  async createSale(input: CreateSaleInput): Promise<{ success: boolean; sale?: Sale; error?: string }> {
    if (!isPositiveNumber(input.quantity)) {
      return { success: false, error: 'Quantidade deve ser um número positivo' };
    }

    const book = await this.bookRepository.findById(input.book_id);
    if (!book) {
      return { success: false, error: 'Livro não encontrado' };
    }

    if (!book.is_available || book.stock < input.quantity) {
      return { success: false, error: 'Estoque insuficiente' };
    }

    const totalPrice = book.price * input.quantity;

    try {
      const sale = await this.saleRepository.create({
        user_id: input.user_id,
        book_id: input.book_id,
        quantity: input.quantity,
        total_price: totalPrice,
        status: 'completed',
      });

      await this.bookRepository.updateStock(input.book_id, input.quantity);

      return { success: true, sale };
    } catch (error) {
      return { success: false, error: 'Erro ao criar venda' };
    }
  }

  async cancelSale(id: number): Promise<{ success: boolean; error?: string }> {
    const sale = await this.saleRepository.findById(id);
    if (!sale) {
      return { success: false, error: 'Venda não encontrada' };
    }

    if (sale.status === 'cancelled') {
      return { success: false, error: 'Venda já está cancelada' };
    }

    try {
      await this.saleRepository.update(id, { status: 'cancelled' });

      const book = await this.bookRepository.findById(sale.book_id);
      if (book) {
        await this.bookRepository.update(sale.book_id, { stock: book.stock + sale.quantity });
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Erro ao cancelar venda' };
    }
  }

  async getTotalSales(): Promise<number> {
    return this.saleRepository.getTotalSales();
  }

  async getFormattedTotalSales(): Promise<string> {
    const total = await this.getTotalSales();
    return formatCurrency(total);
  }
}
