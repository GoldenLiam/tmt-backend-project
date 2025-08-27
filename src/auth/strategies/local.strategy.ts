import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({ usernameField: 'email', passwordField: 'mat_khau' });
  }

  async validate(email: string, mat_khau: string) {
    const user = await this.authService.validateUser({ email, mat_khau });
    if (!user)
      throw new HttpException(
        'Sai email hoặc mật khẩu',
        HttpStatus.UNAUTHORIZED,
      );
    return user;
  }
}
