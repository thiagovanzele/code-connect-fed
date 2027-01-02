export interface Author {
  /** Sem o "@". */
  username: string;
  name: string;
}

export interface Post {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string | null;
  tags: string[];
  author: Author;
  likeCount: number;
  shareCount: number;
  commentCount: number;
  likedByMe: boolean;
  createdAt: string;
}

export interface PostDetails extends Post {
  code: string | null;
}

export interface PostPage {
  items: Post[];
  page: number;
  size: number;
  hasNext: boolean;
}

export interface Like {
  likeCount: number;
  likedByMe: boolean;
}
