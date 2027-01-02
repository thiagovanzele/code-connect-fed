/** Destino depois de entrar: só caminhos da própria aplicação. */
export function toReturnPath(returnUrl: string | undefined): string {
  return returnUrl?.startsWith('/') && !returnUrl.startsWith('//') ? returnUrl : '/feed';
}
