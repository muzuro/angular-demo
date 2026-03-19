export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface PostSearchRequest {
  query: string;
}

export interface ApiErrorResponse {
  status?: number;
  message: string;
  url?: string | null;
}

export interface Identifiable {
  id: string
}
