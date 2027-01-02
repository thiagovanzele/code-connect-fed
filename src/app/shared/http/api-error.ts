import { HttpErrorResponse } from '@angular/common/http';

export interface ApiError {
  message: string;
  /** Mensagens por campo do formulário. */
  fields: Record<string, string>;
}

/** Converte a falha de uma requisição (`ProblemDetail`, no caso da API) em mensagens para a tela. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return { message: 'Não foi possível conectar ao servidor.', fields: {} };
    }

    if (error.status >= 400 && error.status < 500 && error.error?.detail) {
      return { message: error.error.detail, fields: error.error.errors ?? {} };
    }
  }

  return { message: 'Algo deu errado. Tente novamente.', fields: {} };
}
