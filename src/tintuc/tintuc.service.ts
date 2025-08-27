import { BadRequestException, Injectable } from '@nestjs/common';
import { UpdateTintucDto } from './dto/update-tintuc.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { ensureFound } from 'src/utils/ensure-found';

@Injectable()
export class TintucService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(trang: number) {
    console.log(trang);

    const skip = ((trang ?? 0) - 1) * 10;
    if (skip === -10) {
      throw new BadRequestException('Không có trang số 0  ! ???');
    }
    if (skip < 0) {
      throw new BadRequestException('Số không được âm ! ???');
    }
    return await this.prisma.tinTuc.findMany({
      orderBy: { ngay_tao: 'desc' },
      skip: skip,
      take: 10,
    });
  }

  async findOne(name: string) {
    ensureFound(name);
    return ensureFound(
      this.prisma.tinTuc.findMany({
        where: { tieu_de: { contains: name } },
        orderBy: { ngay_tao: 'desc' },
      }),
    );
  }

  async update(id: number, updateTintucDto: UpdateTintucDto) {
    const data = Object.fromEntries(
      Object.entries(updateTintucDto).filter(([_, v]) => v !== undefined),
    );
    if (data.ngay_tao) {
        const date = new Date(data.ngay_tao);
        data.ngay_tao = date;
      }
    const a = await this.prisma.tinTuc.update({
      where: { ma_tin_tuc: id },
      data,
    });
    return ensureFound('Cập nhập thành công !');
  }

  remove(id: number) {
    return `This action removes a #${id} tintuc`;
  }
}
