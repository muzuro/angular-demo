import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {catchError, map, Observable, of} from 'rxjs';
import {Identifiable, Post} from '../models/post.model';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/posts';

  getPosts(query = ''): Observable<Post[]> {
    const params = new HttpParams();

    return this.http.get<Post[]>(this.baseUrl, { params }).pipe(
      map((posts) => {
        const normalized = query.trim().toLowerCase();

        if (!normalized) {
          return posts;
        }

        return posts.filter((post) =>
          [post.title, post.body]
            .join(' ')
            .toLowerCase()
            .includes(normalized)
        );
      }),
      catchError((error) => {
        console.error('Ошибка при загрузке постов:', error);
        // Возвращаем пустой массив, чтобы поток не прервался
        return of([]);
      })
    );
  }

  getPostById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.baseUrl}/${id}`);
  }

  processData(input: unknown) {
    if (typeof input === 'object' && input !== null && 'id' in input) {
      console.log((input as Identifiable).id.toUpperCase());
    }
  }

  createPost(payload: Pick<Post, 'userId' | 'title' | 'body'>): Observable<Post> {
    return this.http.post<Post>(this.baseUrl, payload);
  }

  updatePost(id: number, payload: Partial<Post>): Observable<Post> {
    return this.http.put<Post>(`${this.baseUrl}/${id}`, payload);
  }

  patchPost(id: number, payload: Partial<Post>): Observable<Post> {
    return this.http.patch<Post>(`${this.baseUrl}/${id}`, payload);
  }
}
