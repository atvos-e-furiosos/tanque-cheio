export class LoginService {
  async authenticate(email: string, senha: string): Promise<string | null> {
    console.log('[LoginService] autenticar chamado', { email });

    if (email === 'teste@teste.com' && senha === 'senha123') {
      return 'token-teste';
    }

    return null;
  }
}
