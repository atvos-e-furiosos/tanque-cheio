// Helper puro — entrada → saída, sem efeitos colaterais
// Validação minimalista; reforce conforme a regra do projeto
export const isValidEmail = (email: unknown): boolean => {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (trimmed.length === 0 || trimmed.length > 254) return false;
  // local@dominio.tld — sem espaços, ao menos um ponto no domínio
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
};
