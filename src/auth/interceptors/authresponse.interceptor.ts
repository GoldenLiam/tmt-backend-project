import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class AuthResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        if (Array.isArray(data)) {
          return data.map((item) => {
            delete item?.user.mat_khau;
            delete item?.user.refreshToken;
            return item;
          });
        }

        if (typeof data === 'object' && data !== null) {
          delete data.user.role
          delete data.user.mat_khau;
          delete data.user.refreshToken;
          delete data.user.googleId;
        }

        return data;
      }),
    );
  }
}
