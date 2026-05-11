import { Request, Response } from 'express';
import { AuthorService } from '../services/AuthorService';

export class AuthorController {
  private authorService: AuthorService;

  constructor() {
    this.authorService = new AuthorService();
  }

  index = async (req: Request, res: Response): Promise<void> => {
    try {
      const authors = await this.authorService.getAllAuthors();
      res.render('authors/index', { authors });
    } catch (error) {
      console.error('Erro ao carregar autores:', error);
      res.render('authors/index', { authors: [], error: 'Erro ao carregar autores' });
    }
  };

  show = async (req: Request, res: Response): Promise<void> => {
    try {
      const author = await this.authorService.getAuthorById(parseInt(req.params.id));
      if (!author) {
        res.redirect('/authors');
        return;
      }
      res.render('authors/show', { author });
    } catch (error) {
      console.error('Erro ao carregar autor:', error);
      res.redirect('/authors');
    }
  };

  create = async (req: Request, res: Response): Promise<void> => {
    res.render('authors/create', { author: null, error: null });
  };

  store = async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, biography, nationality, birth_date } = req.body;

      const result = await this.authorService.createAuthor({
        name,
        biography,
        nationality,
        birth_date,
      });

      if (result.success) {
        res.redirect('/authors');
      } else {
        res.render('authors/create', { author: req.body, error: result.error });
      }
    } catch (error) {
      console.error('Erro ao criar autor:', error);
      res.render('authors/create', { author: req.body, error: 'Erro ao criar autor' });
    }
  };

  edit = async (req: Request, res: Response): Promise<void> => {
    try {
      const author = await this.authorService.getAuthorById(parseInt(req.params.id));
      if (!author) {
        res.redirect('/authors');
        return;
      }
      res.render('authors/edit', { author, error: null });
    } catch (error) {
      console.error('Erro ao carregar formulário:', error);
      res.redirect('/authors');
    }
  };

  update = async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, biography, nationality, birth_date } = req.body;

      const result = await this.authorService.updateAuthor(parseInt(req.params.id), {
        name,
        biography,
        nationality,
        birth_date,
      });

      if (result.success) {
        res.redirect('/authors');
      } else {
        const author = await this.authorService.getAuthorById(parseInt(req.params.id));
        res.render('authors/edit', { author, error: result.error });
      }
    } catch (error) {
      console.error('Erro ao atualizar autor:', error);
      const author = await this.authorService.getAuthorById(parseInt(req.params.id));
      res.render('authors/edit', { author, error: 'Erro ao atualizar autor' });
    }
  };

  destroy = async (req: Request, res: Response): Promise<void> => {
    try {
      await this.authorService.deleteAuthor(parseInt(req.params.id));
      res.redirect('/authors');
    } catch (error) {
      console.error('Erro ao deletar autor:', error);
      res.redirect('/authors');
    }
  };
}
