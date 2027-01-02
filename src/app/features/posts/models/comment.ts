import { Author } from './post';

export interface Comment {
  id: number;
  author: Author;
  content: string;
  createdAt: string;
  /** Sempre vazio em uma resposta. */
  replies: Comment[];
}

export interface NewComment {
  content: string;
  /** Comentário raiz que recebe a resposta. */
  parentId?: number;
}

export interface CommentSubmission extends NewComment {
  /** Avisa o formulário do resultado: com erro, o texto digitado é mantido. */
  done: (sent: boolean) => void;
}
