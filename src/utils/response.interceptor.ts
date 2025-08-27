import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Response } from 'express';
import { map, Observable } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const res = ctx.getResponse<Response>();

    
    res.status(200);

    return next.handle().pipe(
      map((data) => {
        return {
          statusCode: 200,
          message: 'Thành công !',
          data,
        };
      }),
    );
  }
}
