import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
  UseInterceptors,
  ValidationPipe,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { DangKyDTO } from './dtos/register.dto';
import { DangNhapDTO } from './dtos/login.dto';
import { JwtGuard } from './guards/jwt.guard';
import { TokenDTO } from './dtos/refresh.dto';
import { AuthResponseInterceptor } from './interceptors/authresponse.interceptor';
import { Roles } from './decorators/roles.decorator';
import { RolesGuard } from './guards/roles.guard';
import { LocalGuard } from './guards/local.guard';
import { Request } from 'express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiHeader,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { GoogleLoginDto } from './dtos/gg.dto';

@ApiBearerAuth('Bearer')
@ApiTags('XacThuc')
@Controller('XacThuc')
@UseInterceptors(AuthResponseInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('DangKy')
  @ApiOperation({ description: 'Đăng kí tài khoản cho người dùng' })
  register(@Body() registerDTO: DangKyDTO) {
    return this.authService.register(registerDTO);
  }

  @Post('DangNhap')
  @ApiOperation({ description: 'Đăng nhập email,mat_khau để lấy accessToken' })
  @UseGuards(LocalGuard)
  login(@Req() req: Request, @Body() loginDTO: DangNhapDTO) {
    return req.user;
  }

  @ApiOperation({
    description: 'Nhập token Google để nhận accessToken của app',
  })
  @ApiBody({ description: 'Nhập token của Google!', type: GoogleLoginDto })
  @Post('DangNhapBangGoogle')
  async loginWithGoogle(@Body('idToken') idToken: string) {
    const user = await this.authService.verifyIdToken(idToken);
    return {
      user,
    };
  }

  // @Get('DangNhap')
  // // @UseGuards(JwtGuard)
  // // @ApiHeader({
  // //   name: 'accessToken',
  // //   description: 'Nhập access token (VD: [token])',
  // //   required: true, // không bắt buộc
  // // })
  // ok() {
  //   return 'ok';
  // }

  @Post('LayRefreshToken')
  @ApiOperation({ description: 'lấy refreshToken khi bị hết hạn !' })
  refreshToken(@Body() tokenDTO: TokenDTO) {
    return this.authService.refreshTokens(tokenDTO.refreshToken);
  }
}
