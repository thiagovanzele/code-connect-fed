import { User } from '../../../core/auth/session';

export interface LoginResponse {
  token: string;
  type: string;
  /** Validade do token, em segundos. */
  expiresIn: number;
  user: User;
}
