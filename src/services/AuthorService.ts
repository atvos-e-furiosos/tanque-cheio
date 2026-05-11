import { AuthorRepository, Author } from '../repositories/AuthorRepository';
import { isNotEmpty, sanitizeString } from '../helpers/validation';

export interface CreateAuthorInput {
  name: string;
  biography: string;
  nationality: string;
  birth_date: string | Date;
}

export interface UpdateAuthorInput {
  name?: string;
  biography?: string;
  nationality?: string;
  birth_date?: string | Date;
}

export class AuthorService {
  private authorRepository: AuthorRepository;

  constructor() {
    this.authorRepository = new AuthorRepository();
  }

  async getAllAuthors(): Promise<Author[]> {
    return this.authorRepository.findAll();
  }

  async getAuthorById(id: number): Promise<Author | null> {
    return this.authorRepository.findById(id);
  }

  async createAuthor(input: CreateAuthorInput): Promise<{ success: boolean; author?: Author; error?: string }> {
    if (!isNotEmpty(input.name)) {
      return { success: false, error: 'Nome é obrigatório' };
    }

    if (!isNotEmpty(input.nationality)) {
      return { success: false, error: 'Nacionalidade é obrigatória' };
    }

    try {
      const author = await this.authorRepository.create({
        name: sanitizeString(input.name),
        biography: sanitizeString(input.biography),
        nationality: sanitizeString(input.nationality),
        birth_date: new Date(input.birth_date),
      });

      return { success: true, author };
    } catch (error) {
      return { success: false, error: 'Erro ao criar autor' };
    }
  }

  async updateAuthor(id: number, input: UpdateAuthorInput): Promise<{ success: boolean; author?: Author; error?: string }> {
    const author = await this.authorRepository.findById(id);
    if (!author) {
      return { success: false, error: 'Autor não encontrado' };
    }

    const updateData: Partial<Author> = {};
    if (input.name) updateData.name = sanitizeString(input.name);
    if (input.biography !== undefined) updateData.biography = sanitizeString(input.biography);
    if (input.nationality) updateData.nationality = sanitizeString(input.nationality);
    if (input.birth_date) updateData.birth_date = new Date(input.birth_date);

    try {
      const updatedAuthor = await this.authorRepository.update(id, updateData);
      return { success: true, author: updatedAuthor || undefined };
    } catch (error) {
      return { success: false, error: 'Erro ao atualizar autor' };
    }
  }

  async deleteAuthor(id: number): Promise<{ success: boolean; error?: string }> {
    const author = await this.authorRepository.findById(id);
    if (!author) {
      return { success: false, error: 'Autor não encontrado' };
    }

    try {
      await this.authorRepository.delete(id);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Erro ao deletar autor' };
    }
  }

  async searchAuthorsByName(name: string): Promise<Author[]> {
    return this.authorRepository.findByName(name);
  }

  async getAuthorsByNationality(nationality: string): Promise<Author[]> {
    return this.authorRepository.findByNationality(nationality);
  }
}
