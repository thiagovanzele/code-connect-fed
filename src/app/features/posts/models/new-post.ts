export interface NewPost {
  title: string;
  description: string;
  code: string | null;
  thumbnailUrl: string | null;
  tags: string[];
}
