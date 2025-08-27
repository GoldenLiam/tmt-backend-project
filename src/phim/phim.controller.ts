import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  BadRequestException,
  Query,
  Patch,
  Body,
  Put,
  UseGuards,
  Delete,
} from '@nestjs/common';
import { PhimService } from './phim.service';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { PhimDTO } from './dtos/phim.dto';
import { JwtGuard } from 'src/auth/guards/jwt.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('Phim')
@ApiBearerAuth('Bearer')
export class PhimController {
  constructor(private readonly phimService: PhimService) {}

  @Get('LayTheLoai')
  @ApiOperation({
    description: 'Lấy tất cả thể loại của phim.',
  })
  async layTheLoai() {
    let a = new Date();
    
    return await this.phimService.layTheLoai();
  }

  @Get('LayPhimDangHot')
  @ApiOperation({
    description:
      'Trả về top 5 phim hiện đang hot ở các rạp. Đã sort theo thứ tự Đang chiếu, sắp chiếu, ngưng chiếu',
  })
  async layPhimDangHot() {
    return await this.phimService.layPhimDangHot();
  }

  @Get('LayPhimDangChieu')
  @ApiOperation({
    description:
      'Trả về toàn bộ phim hiện đang chiếu ở các rạp. Đã sort theo ngày phát hành',
  })
  async layPhimDangChieu() {
    return await this.phimService.layPhimDangChieu();
  }

  @Get('LayPhimSapChieu')
  @ApiOperation({
    description: 'Trả về toàn bộ phim sắp chiếu ở các rạp.',
  })
  async layPhimSapChieu() {
    return await this.phimService.layPhimSapChieu();
  }

  @Get('LayThongTinPhim/:id')
  @ApiParam({ name: 'id', description: 'Nhập id phim', type: 'number' })
  @ApiOperation({
    description: 'Trả về thông tin của phim dựa theo id.',
  })
  async layThongTinPhim(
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
  ) {
    return await this.phimService.layThongTinPhim(id);
  }

  @Get('TimPhim')
  @ApiOperation({
    description:
      'Trả về danh sách phim dựa theo tên phim. Đã sort theo ngày phát hành',
  })
  @ApiQuery({ description: 'Nhập tên phim', name: 'tenphim', type: 'string' })
  async timPhim(@Query('tenphim') tenPhim: string) {
    return await this.phimService.timPhim(tenPhim);
  }

  @Get('TimPhimLienQuan/:id')
  @ApiOperation({
    description:
      'Trả về danh sách phim liên quan dựa theo id phim. Tìm dựa theo thể loại giống với phim đó',
  })
  @ApiParam({
    description: 'Nhập id phim',
    name: 'id',
    type: 'number',
  })
  async timPhimLienQuan(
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
  ) {
    return await this.phimService.timPhimLienQuan(id);
  }

  @Get('TimPhimTheoTheLoai')
  @ApiOperation({
    description:
      'Trả về danh sách phim dựa theo thể loai. Đã sort theo ngày phát hành',
  })
  @ApiQuery({
    description: 'Nhập mã thể loại',
    name: 'matheloai',
    type: 'number',
  })
  async timPhimtheotheloai(
    @Query(
      'matheloai',
      new ParseIntPipe({
        exceptionFactory: (error) => {
          return new BadRequestException({
            message: 'matheloai phải là số nguyên hợp lệ',
          });
        },
      }),
    )
    matheloai: number,
  ) {
    return await this.phimService.timPhimtheotheloai(matheloai);
  }

  @Get('TimPhimTheoDienVien')
  @ApiOperation({
    description:
      'Trả về danh sách phim dựa diễn viên đóng. Đã sort theo ngày phát hành',
  })
  @ApiQuery({
    description: 'Nhập tên diễn viên',
    name: 'dienvien',
    type: 'string',
  })
  async timPhimtheodienvien(
    @Query('dienvien')
    dienvien: string,
  ) {
    return await this.phimService.timPhimtheodienvien(dienvien);
  }

  @ApiHeader({
    name: 'accessToken',
    description: 'Nhập access token (VD: [token])',
    required: true,
  })
  @ApiOperation({
    description: 'Sửa thông tin của phim dựa theo id.',
  })
  @ApiParam({ description: 'Nhập id phim', name: 'id', type: 'number' })
  @UseGuards(JwtGuard, RolesGuard)
  @Roles('ADMIN')
  @Patch('SuaPhim/:id')
  async suaPhim(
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
    @Body() phimDTO: PhimDTO,
  ) {
    return await this.phimService.suaPhim(id, phimDTO);
  }

  @ApiHeader({
    name: 'accessToken',
    description: 'Nhập access token (VD: [token])',
    required: true,
  })
  @ApiOperation({
    description: 'Xoá phim dựa theo id.(Nhạy cảm !!!!!!!!!)',
  })
  @Delete('XoaPhim/:id')
  @ApiParam({ description: 'Nhập id phim', name: 'id', type: 'number' })
  @UseGuards(JwtGuard, RolesGuard)
  @Roles('ADMIN')
  async xoaPhim(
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
  ) {
    return await this.phimService.xoaPhim(id);
  }
}
