import { BookRepository, Book, BookWithAuthor } from '../repositories/BookRepository';
import { AuthorRepository } from '../repositories/AuthorRepository';
import { isNotEmpty, sanitizeString, isPositiveNumber } from '../helpers/validation';

export interface CreateBookInput {
  title: string;
  description: string;
  isbn: string;
  price: number;
  stock: number;
  author_id: number;
}

export interface UpdateBookInput {
  title?: string;
  description?: string;
  isbn?: string;
  price?: number;
  stock?: number;
  author_id?: number;
  is_available?: boolean;
}

export class BookService {
  private bookRepository: BookRepository;
  private authorRepository: AuthorRepository;

  constructor() {
    this.bookRepository = new BookRepository();
    this.authorRepository = new AuthorRepository();
  }

  async getAllBooks(): Promise<BookWithAuthor[]> {
    return this.bookRepository.findAllWithAuthors();
  }

  async getBookById(id: number): Promise<BookWithAuthor | null> {
    return this.bookRepository.findByIdWithAuthor(id);
  }

  async createBook(input: CreateBookInput): Promise<{ success: boolean; book?: Book; error?: string }> {
    if (!isNotEmpty(input.title)) {
      return { success: false, error: 'Título é obrigatório' };
    }

    if (!isPositiveNumber(input.price)) {
      return { success: false, error: 'Preço deve ser um número positivo' };
    }

    if (!isPositiveNumber(input.stock) && input.stock !== 0) {
      return { success: false, error: 'Estoque deve ser um número positivo' };
    }

    const author = await this.authorRepository.findById(input.author_id);
    if (!author) {
      return { success: false, error: 'Autor não encontrado' };
    }

    try {
      const book = await this.bookRepository.create({
        title: sanitizeString(input.title),
        description: sanitizeString(input.description),
        isbn: input.isbn,
        price: input.price,
        stock: input.stock,
        author_id: input.author_id,
        is_available: input.stock > 0,
      });

      return { success: true, book };
    } catch (error) {
      return { success: false, error: 'Erro ao criar livro' };
    }
  }

  async updateBook(id: number, input: UpdateBookInput): Promise<{ success: boolean; book?: Book; error?: string }> {
    const book = await this.bookRepository.findById(id);
    if (!book) {
      return { success: false, error: 'Livro não encontrado' };
    }

    if (input.author_id) {
      const author = await this.authorRepository.findById(input.author_id);
      if (!author) {
        return { success: false, error: 'Autor não encontrado' };
      }
    }

    const updateData: Partial<Book> = {};
    if (input.title) updateData.title = sanitizeString(input.title);
    if (input.description !== undefined) updateData.description = sanitizeString(input.description);
    if (input.isbn) updateData.isbn = input.isbn;
    if (input.price !== undefined && isPositiveNumber(input.price)) updateData.price = input.price;
    if (input.stock !== undefined) {
      updateData.stock = input.stock;
      updateData.is_available = input.stock > 0;
    }
    if (input.author_id) updateData.author_id = input.author_id;
    if (input.is_available !== undefined) updateData.is_available = input.is_available;

    try {
      const updatedBook = await this.bookRepository.update(id, updateData);
      return { success: true, book: updatedBook || undefined };
    } catch (error) {
      return { success: false, error: 'Erro ao atualizar livro' };
    }
  }

  async deleteBook(id: number): Promise<{ success: boolean; error?: string }> {
    const book = await this.bookRepository.findById(id);
    if (!book) {
      return { success: false, error: 'Livro não encontrado' };
    }

    try {
      await this.bookRepository.delete(id);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Erro ao deletar livro' };
    }
  }

  async searchBooksByTitle(title: string): Promise<Book[]> {
    return this.bookRepository.findByTitle(title);
  }

  async getBooksByAuthor(authorId: number): Promise<Book[]> {
    return this.bookRepository.findByAuthorId(authorId);
  }

  async getAvailableBooks(): Promise<BookWithAuthor[]> {
    const allBooks = await this.bookRepository.findAllWithAuthors();
    return allBooks.filter(book => book.is_available && book.stock > 0);
  }
}
