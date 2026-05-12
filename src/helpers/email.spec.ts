import { isValidEmail } from './email';

describe('isValidEmail', () => {
  // AAA — Arrange / Act / Assert

  it('aceita um email bem formado', () => {
    expect(isValidEmail('bruno@inteli.edu.br')).toBe(true);
  });

  it('rejeita string sem @', () => {
    expect(isValidEmail('brunoinvalido.com')).toBe(false);
  });

  it('rejeita string vazia', () => {
    expect(isValidEmail('')).toBe(false);
  });

  it('rejeita valores não-string', () => {
    expect(isValidEmail(undefined)).toBe(false);
    expect(isValidEmail(null)).toBe(false);
    expect(isValidEmail(42)).toBe(false);
  });

  it('rejeita email sem ponto no domínio', () => {
    expect(isValidEmail('bruno@inteli')).toBe(false);
  });
});
