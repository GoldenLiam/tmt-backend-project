import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import { OAuth2Client } from 'google-auth-library';
import { PrismaService } from 'src/prisma/prisma.service';
import { decodePassword, encodePassword } from 'src/utils/bcrypt';

@Injectable()
export class AuthService {
  // Hàm verify token
  async verifyIdToken(idToken: string) {
    const client = new OAuth2Client();
    try {
      const ticket = await client.verifyIdToken({
        idToken,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();

      console.log('User Info:', payload);

      return payload;
    } catch (err) {
      const message = err?.message;
      if (message.includes("Can't parse token envelope")) {
        throw new BadRequestException('idToken của Google không hợp lệ !!');
      }

      // Trả thông tin lỗi chi tiết cho client (hoặc debug)
      throw new BadRequestException(
        'Phải lấy tokenId từ app Mobile gửi lên ! Này không dùng Swagger được vì chính sách Google !',
      );
    }
  }

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(user: Prisma.UserCreateInput) {
    try {
      if (!user.mat_khau) {
        return null;
      }
      // Kiểm tra ngày sinh hợp lệ
      if (user.ngay_sinh) {
        const date = new Date(user.ngay_sinh);
        user.ngay_sinh = date;
      }
      const passwordHashed = encodePassword(user.mat_khau);

      const createdUser = await this.prisma.user.create({
        data: {
          ...user,
          mat_khau: passwordHashed,
        },
      });

      return {
        user: createdUser,
      };
    } catch (error) {
      console.log(error);
    }
  }

  async validateUser(user: Prisma.UserCreateInput) {
    const findUser = await this.prisma.user.findUnique({
      where: { email: user.email },
    });

    if (!findUser || !user.mat_khau || !findUser.mat_khau) {
      return null;
    }

    const isMatched = decodePassword(user.mat_khau, findUser.mat_khau);
    if (!isMatched) {
      return null;
    }

    const payload = {
      sub: findUser.ma_user,
      role: findUser.role,
    };

    // ✅ Tạo token mới
    const accessToken = this.generateAccessTokens(payload);
    const refreshToken = this.generateRefreshTokens(payload);

    // ✅ Cập nhật refreshToken mới vào DB (đã hash nếu bạn hash nó)
    await this.prisma.user.update({
      where: { ma_user: findUser.ma_user },
      data: {
        refreshToken: refreshToken,
      },
    });

    return {
      accessToken: accessToken,
      refreshToken: refreshToken,
      user: findUser,
    };
  }

  async refreshTokens(refreshToken: string) {
    try {
      // 1. Giải mã refresh token
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.config.get<string>('JWT_REFRESH_SECRET'),
      });

      // 2. Tìm user từ payload
      const user = await this.prisma.user.findUnique({
        where: { ma_user: payload.sub },
      });

      if (!user || !user.refreshToken) {
        throw new UnauthorizedException('Invalid User!');
      }

      // 4. Tạo access token mới
      const newAccessToken = this.jwtService.sign(
        {
          sub: user.ma_user,
          role: user.role,
        },
        {
          secret: this.config.get<string>('JWT_ACCESS_SECRET'),
          expiresIn: this.config.get<string>('JWT_ACCESS_EXPIRES_IN'),
        },
      );

      return { newAccessToken, user };
    } catch (err) {
      throw new UnauthorizedException(
        'Refresh token không đúng hoặc đã hết hạn',
      );
    }
  }

  generateAccessTokens(payload: any) {
    const accessToken = this.jwtService.sign(payload, {
      secret: this.config.get<string>('JWT_ACCESS_SECRET'),
      expiresIn: this.config.get<string>('JWT_ACCESS_EXPIRES_IN'),
    });

    return accessToken;
  }

  generateRefreshTokens(payload: any) {
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.config.get<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.config.get<string>('JWT_REFRESH_EXPIRES_IN'),
    });

    return refreshToken;
  }
}
