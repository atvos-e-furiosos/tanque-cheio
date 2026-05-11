import { Request, Response } from 'express';
import { BookService } from '../services/BookService';
import { SaleService } from '../services/SaleService';

export class HomeController {
  private bookService: BookService;
  private saleService: SaleService;

  constructor() {
    this.bookService = new BookService();
    this.saleService = new SaleService();
  }

  index = async (req: Request, res: Response): Promise<void> => {
    try {
      const books = await this.bookService.getAvailableBooks();
      res.render('home/index', { books });
    } catch (error) {
      console.error('Erro ao carregar livros:', error);
      res.render('home/index', { books: [], error: 'Erro ao carregar livros' });
    }
  };

  dashboard = async (req: Request, res: Response): Promise<void> => {
    try {
      const books = await this.bookService.getAllBooks();
      const totalSales = await this.saleService.getFormattedTotalSales();
      const sales = await this.saleService.getAllSales();

      res.render('home/dashboard', {
        books,
        totalSales,
        sales,
        stats: {
          totalBooks: books.length,
          totalSales: sales.length,
        }
      });
    } catch (error) {
      console.error('Erro ao carregar dashboard:', error);
      res.redirect('/');
    }
  };
}
