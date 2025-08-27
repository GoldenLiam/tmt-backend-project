import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiExcludeController, ApiHeader } from '@nestjs/swagger';
import { JwtGuard } from 'src/auth/guards/jwt.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { FetchService } from './fetch.service';

@Controller('fetch')
@ApiExcludeController()
@UseGuards(JwtGuard,RolesGuard)
export class FetchController {
  constructor(private readonly fetchService: FetchService) {}

  @Get('Phim')
  @Roles("ADMIN")
  @ApiHeader({
      name: 'accessToken',
      description: 'Nhập access token (VD: [token])',
      required: true, // không bắt buộc
    })
  async getCategory() {
    // const a = await this.fetchService.getSubData();

    await this.fetchService.getMovie();
    return 'ok';
  }

  @Get('TinTuc')
  @Roles("ADMIN")
  @ApiHeader({
      name: 'accessToken',
      description: 'Nhập access token (VD: [token])',
      required: true, // không bắt buộc
    })
  async getNews() {
    const a = await this.fetchService.getSubData();

    await this.fetchService.getNews();
    return 'ok';
  }
}
