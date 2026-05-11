import { Request, Response } from 'express';
import { BookService } from '../services/BookService';
import { AuthorService } from '../services/AuthorService';

export class BookController {
  private bookService: BookService;
  private authorService: AuthorService;

  constructor() {
    this.bookService = new BookService();
    this.authorService = new AuthorService();
  }

  index = async (req: Request, res: Response): Promise<void> => {
    try {
      const books = await this.bookService.getAllBooks();
      res.render('books/index', { books });
    } catch (error) {
      console.error('Erro ao carregar livros:', error);
      res.render('books/index', { books: [], error: 'Erro ao carregar livros' });
    }
  };

  show = async (req: Request, res: Response): Promise<void> => {
    try {
      const book = await this.bookService.getBookById(parseInt(req.params.id));
      if (!book) {
        res.redirect('/books');
        return;
      }
      res.render('books/show', { book });
    } catch (error) {
      console.error('Erro ao carregar livro:', error);
      res.redirect('/books');
    }
  };

  create = async (req: Request, res: Response): Promise<void> => {
    try {
      const authors = await this.authorService.getAllAuthors();
      res.render('books/create', { book: null, authors, error: null });
    } catch (error) {
      console.error('Erro ao carregar formulário:', error);
      res.redirect('/books');
    }
  };

  store = async (req: Request, res: Response): Promise<void> => {
    try {
      const { title, description, isbn, price, stock, author_id } = req.body;

      const result = await this.bookService.createBook({
        title,
        description,
        isbn,
        price: parseFloat(price),
        stock: parseInt(stock),
        author_id: parseInt(author_id),
      });

      if (result.success) {
        res.redirect('/books');
      } else {
        const authors = await this.authorService.getAllAuthors();
        res.render('books/create', { book: req.body, authors, error: result.error });
      }
    } catch (error) {
      console.error('Erro ao criar livro:', error);
      const authors = await this.authorService.getAllAuthors();
      res.render('books/create', { book: req.body, authors, error: 'Erro ao criar livro' });
    }
  };

  edit = async (req: Request, res: Response): Promise<void> => {
    try {
      const book = await this.bookService.getBookById(parseInt(req.params.id));
      if (!book) {
        res.redirect('/books');
        return;
      }
      const authors = await this.authorService.getAllAuthors();
      res.render('books/edit', { book, authors, error: null });
    } catch (error) {
      console.error('Erro ao carregar formulário:', error);
      res.redirect('/books');
    }
  };

  update = async (req: Request, res: Response): Promise<void> => {
    try {
      const { title, description, isbn, price, stock, author_id, is_available } = req.body;

      const result = await this.bookService.updateBook(parseInt(req.params.id), {
        title,
        description,
        isbn,
        price: parseFloat(price),
        stock: parseInt(stock),
        author_id: parseInt(author_id),
        is_available: is_available === 'on',
      });

      if (result.success) {
        res.redirect('/books');
      } else {
        const authors = await this.authorService.getAllAuthors();
        const book = await this.bookService.getBookById(parseInt(req.params.id));
        res.render('books/edit', { book, authors, error: result.error });
      }
    } catch (error) {
      console.error('Erro ao atualizar livro:', error);
      const authors = await this.authorService.getAllAuthors();
      const book = await this.bookService.getBookById(parseInt(req.params.id));
      res.render('books/edit', { book, authors, error: 'Erro ao atualizar livro' });
    }
  };

  destroy = async (req: Request, res: Response): Promise<void> => {
    try {
      await this.bookService.deleteBook(parseInt(req.params.id));
      res.redirect('/books');
    } catch (error) {
      console.error('Erro ao deletar livro:', error);
      res.redirect('/books');
    }
  };
}
