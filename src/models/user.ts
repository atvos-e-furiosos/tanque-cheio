// Contrato compartilhado entre as 6 camadas — a "verdade" sobre o que é um User
export interface User {
  id: number;
  name: string;
  email: string;
}
