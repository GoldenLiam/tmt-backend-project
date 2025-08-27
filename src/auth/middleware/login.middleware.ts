import { Injectable, NestMiddleware, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoginMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const allowedFields = ['email', 'mat_khau'];
    const bodyKeys = Object.keys(req.body);

    // Check thiếu trường
    for (const field of allowedFields) {
      if (!bodyKeys.includes(field)) {
        throw new HttpException(
          `Thiếu trường ${field}`,
          HttpStatus.BAD_REQUEST,
        );
      }
    }

    // Check trường dư
   const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));

    if (extraFields.length > 0) {
      throw new HttpException(
        `Các trường dư: ${extraFields.join(', ')} (Hãy xoá các trường này)`,
        HttpStatus.BAD_REQUEST,
      );
    }

    next();
  }
}
