
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const apiErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const errorMessage = error.error?.message || error.message || 'Server error occurred';
      
      const apiError = {
        status: error.status,
        message: errorMessage,
        url: error.url,
      };

      console.error('🔴 API Error:', apiError);

      return throwError(() => new Error(errorMessage));
    })
  );
};
