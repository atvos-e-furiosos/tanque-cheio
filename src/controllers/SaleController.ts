import { Request, Response } from 'express';
import { SaleService } from '../services/SaleService';
import { BookService } from '../services/BookService';

export class SaleController {
  private saleService: SaleService;
  private bookService: BookService;

  constructor() {
    this.saleService = new SaleService();
    this.bookService = new BookService();
  }

  index = async (req: Request, res: Response): Promise<void> => {
    try {
      const sales = await this.saleService.getAllSales();
      res.render('sales/index', { sales });
    } catch (error) {
      console.error('Erro ao carregar vendas:', error);
      res.render('sales/index', { sales: [], error: 'Erro ao carregar vendas' });
    }
  };

  show = async (req: Request, res: Response): Promise<void> => {
    try {
      const sale = await this.saleService.getSaleById(parseInt(req.params.id));
      if (!sale) {
        res.redirect('/sales');
        return;
      }
      res.render('sales/show', { sale });
    } catch (error) {
      console.error('Erro ao carregar venda:', error);
      res.redirect('/sales');
    }
  };

  create = async (req: Request, res: Response): Promise<void> => {
    try {
      const book = await this.bookService.getBookById(parseInt(req.params.bookId));
      if (!book) {
        res.redirect('/books');
        return;
      }
      res.render('sales/create', { book, sale: null, error: null });
    } catch (error) {
      console.error('Erro ao carregar formulário:', error);
      res.redirect('/books');
    }
  };

  store = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.session.current_id;
      if (!userId) {
        res.redirect('/auth/login');
        return;
      }

      const { book_id, quantity } = req.body;

      const result = await this.saleService.createSale({
        user_id: userId,
        book_id: parseInt(book_id),
        quantity: parseInt(quantity),
      });

      if (result.success) {
        res.redirect('/sales/my-sales');
      } else {
        const book = await this.bookService.getBookById(parseInt(book_id));
        res.render('sales/create', { book, sale: req.body, error: result.error });
      }
    } catch (error) {
      console.error('Erro ao criar venda:', error);
      const book = await this.bookService.getBookById(parseInt(req.body.book_id));
      res.render('sales/create', { book, sale: req.body, error: 'Erro ao criar venda' });
    }
  };

  mySales = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.session.current_id;
      if (!userId) {
        res.redirect('/auth/login');
        return;
      }

      const sales = await this.saleService.getSalesByUser(userId);
      res.render('sales/my-sales', { sales });
    } catch (error) {
      console.error('Erro ao carregar vendas:', error);
      res.render('sales/my-sales', { sales: [], error: 'Erro ao carregar vendas' });
    }
  };

  cancel = async (req: Request, res: Response): Promise<void> => {
    try {
      await this.saleService.cancelSale(parseInt(req.params.id));
      res.redirect('/sales');
    } catch (error) {
      console.error('Erro ao cancelar venda:', error);
      res.redirect('/sales');
    }
  };
}
