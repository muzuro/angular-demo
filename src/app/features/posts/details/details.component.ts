import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, switchMap } from 'rxjs';

import { PostsService } from '../../../core/services/posts.service';
import { Post } from '../../../core/models/post.model';

@Component({
  standalone: true,
  selector: 'app-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly postsService = inject(PostsService);

  /**
   * Observable pipeline:
   * - paramMap: get 'id' from route params
   * - map: convert to number
   * - switchMap: fetch post data by id
   * - catchError: handle errors
   */
  post$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) =>
      this.postsService.getPostById(id).pipe(
        catchError((error) => {
          console.error('Failed to load post details:', error);
          return of(null as Post | null);
        })
      )
    )
  );
  protected readonly alert = alert;
}
