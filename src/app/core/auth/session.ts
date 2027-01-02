export interface User {
  id: number;
  name: string;
  email: string;
  role: 'USUARIO' | 'ADMIN';
}

export interface Session {
  token: string;
  /** Instante em que o token expira, em milissegundos desde a época. */
  expiresAt: number;
  user: User;
}
