import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  BadRequestException,
  ParseIntPipe,
} from '@nestjs/common';
import { TintucService } from './tintuc.service';
import { UpdateTintucDto } from './dto/update-tintuc.dto';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { JwtGuard } from 'src/auth/guards/jwt.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { ApiHeader, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';

@Controller('TinTuc')
export class TintucController {
  constructor(private readonly tintucService: TintucService) {}

  @ApiOperation({
    description: 'Lấy 10 tin tức theo trang.',
  })
  @ApiQuery({
    description: 'Nhập trang muốn hiển thị',
    name: 'trang',
    type: 'number',
  })
  @Get('LayTinTucTheoTrang')
  findAll(
    @Query(
      'trang',
      new ParseIntPipe({
        exceptionFactory: (error) => {
          return new BadRequestException({
            message: 'Trang phải là số nguyên hợp lệ',
          });
        },
      }),
    )
    trang: number,
  ) {
    return this.tintucService.findAll(trang);
  }

  @ApiOperation({
    description: 'Tìm tin tức dựa theo tiêu đề.',
  })
  @ApiQuery({
    description: 'Nhập tiêu đề tin tức',
    name: 'name',
    type: 'string',
  })
  @Get('TimTinTuc')
  findOne(@Query('name') name: string) {
    return this.tintucService.findOne(name);
  }

  @ApiHeader({
    name: 'accessToken',
    description: 'Nhập access token (VD: [token])',
    required: true,
  })
  @ApiOperation({
    description: 'Sửa thông tin của tin tức dựa theo id.',
  })
  @ApiParam({ description: 'Nhập id tin tức', name: 'id', type: 'number' })
  @UseGuards(JwtGuard, RolesGuard)
  @Roles('ADMIN')
  @Patch('SuaTinTuc/:id')
  update(
    @Param(
      'id',
      new ParseIntPipe({
        exceptionFactory: (error) => {
          return new BadRequestException({
            message: 'ID phải là số nguyên hợp lệ',
          });
        },
      }),
    )
    id: number,
    @Body() updateTintucDto: UpdateTintucDto,
  ) {
    return this.tintucService.update(id, updateTintucDto);
  }

  @ApiHeader({
    name: 'accessToken',
    description: 'Nhập access token (VD: [token])',
    required: true,
  })
  @ApiOperation({
    description: 'Xoá tin tức dựa theo id.',
  })
  @ApiParam({ description: 'Nhập id tin tức', name: 'id', type: 'number' })
  @UseGuards(JwtGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tintucService.remove(+id);
  }
}
