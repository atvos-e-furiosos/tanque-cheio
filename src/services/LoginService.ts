export class LoginService {
  async authenticate(email: string, senha: string) {
    console.log('[LoginService] autenticar chamado', { email });
    return null;
  }
}
