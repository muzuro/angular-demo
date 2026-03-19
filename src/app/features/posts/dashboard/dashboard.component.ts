
import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  of,
  startWith,
  switchMap,
} from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { PostsService } from '../../../core/services/posts.service';
import { Post } from '../../../core/models/post.model';
import { SearchInputComponent } from '../../../shared/components/search-input/search-input.component';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, ReactiveFormsModule, SearchInputComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private readonly postsService = inject(PostsService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly searchControl = new FormControl('', { nonNullable: true });

  /**
   * Observable pipeline:
   * - valueChanges: listen to search input changes
   * - startWith: emit initial value
   * - debounceTime: wait 300ms before searching
   * - distinctUntilChanged: skip if value didn't change
   * - switchMap: cancel previous requests when new search happens
   * - catchError: handle errors gracefully
   * - takeUntilDestroyed: clean up on component destroy
   */
  posts$ = this.searchControl.valueChanges.pipe(
    startWith(this.searchControl.value),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap((query) =>
      this.postsService.getPosts(query).pipe(
        catchError((error) => {
          console.error('Failed to load posts:', error);
          return of([] as Post[]);
        })
      )
    ),
    takeUntilDestroyed(this.destroyRef)
  );

  /**
   * TrackBy function for *ngFor performance optimization
   * Prevents unnecessary DOM re-renders
   */
  trackByPostId = (_index: number, post: Post): number => post.id;

  openDetails(post: Post): void {
    void this.router.navigate(['/posts', post.id]);
  }
}
