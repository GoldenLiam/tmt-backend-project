import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma, Status } from '@prisma/client';
import { ensureFound } from 'src/utils/ensure-found';
import { PhimDTO } from './dtos/phim.dto';

@Injectable()
export class PhimService {
  async timPhimtheodienvien(dienvien: string) {
    ensureFound(dienvien);
    return ensureFound(
      await this.prisma.phim.findMany({
        where: {
          phim_dienvien: {
            some: { dienVien: { ten_dien_vien: { contains: dienvien } } },
          },
        },
        select: {
          ma_phim: true,
          ten_phim: true,
          theloai: true,
          anh_poster: true,
          gioi_han_tuoi: true,
          ngay_chieu_som: true,
          tong_diem_danh_gia: true,
          luot_danh_gia: true,
          trang_thai_toan_cuc: true,
        },
        orderBy: { ngay_phat_hanh: 'desc' },
      }),
    );
  }
  async timPhimLienQuan(id: number) {
    // Lấy tất cả mã thể loại của phim
    const theloai = await this.prisma.theLoai.findMany({
      where: { phim: { some: { ma_phim: id } } },
      select: { ma_the_loai: true },
    });
    ensureFound(theloai);

    const maTheLoai = theloai.map((t) => t.ma_the_loai);

    // Lấy tất cả phim thuộc các thể loại này
    const phimLienQuan = await this.prisma.phim.findMany({
      where: { theloai: { some: { ma_the_loai: { in: maTheLoai } } } },
      select: {
        ma_phim: true,
        ten_phim: true,
        theloai: true,
        anh_poster: true,
        gioi_han_tuoi: true,
        ngay_chieu_som: true,
        tong_diem_danh_gia: true,
        luot_danh_gia: true,
        trang_thai_toan_cuc: true,
      },
    });

    return ensureFound(phimLienQuan);
  }
  async timPhimtheotheloai(matheloai: number) {
    return ensureFound(
      await this.prisma.phim.findMany({
        where: { theloai: { some: { ma_the_loai: matheloai } } },
        select: {
          ma_phim: true,
          ten_phim: true,
          theloai: true,
          anh_poster: true,
          gioi_han_tuoi: true,
          ngay_chieu_som: true,
          tong_diem_danh_gia: true,
          luot_danh_gia: true,
          trang_thai_toan_cuc: true,
        },
        orderBy: { ngay_phat_hanh: 'desc' },
      }),
    );
  }
  async layTheLoai() {
    return ensureFound(await this.prisma.theLoai.findMany());
  }
  async xoaPhim(id: number) {
    await this.prisma.phim.delete({ where: { ma_phim: id } });
    return ensureFound('Xoá thành công !!');
  }
  async suaPhim(id: number, phimDTO: PhimDTO) {
    const data = Object.fromEntries(
      Object.entries(phimDTO).filter(([_, v]) => v !== undefined),
    );
    if (data.ngay_chieu_som) {
        const date = new Date(data.ngay_chieu_som);
        data.ngay_chieu_som = date;
      }
    const a = await this.prisma.phim.update({
      where: { ma_phim: id },
      data,
    });
    return ensureFound('Cập nhập thành công !');
  }
  async timPhim(tenPhim: string) {
    ensureFound(tenPhim);
    const phimList = await this.prisma.phim.findMany({
      where: {
        ten_phim: { contains: tenPhim },
      },

      orderBy: [
        { trang_thai_toan_cuc: 'asc' },
        { ngay_chieu_som: 'desc' },
        { ngay_phat_hanh: 'desc' },
      ],
      select: {
        ma_phim: true,
        ten_phim: true,
        theloai: true,
        anh_poster: true,
        gioi_han_tuoi: true,
        ngay_chieu_som: true,
        tong_diem_danh_gia: true,
        luot_danh_gia: true,
        ngay_phat_hanh: true,
        trang_thai_toan_cuc: true,
      },
    });
    
    
    return ensureFound(phimList);
  }

  async layThongTinPhim(id: number) {
    const phim = await this.prisma.phim.findUnique({
      where: {
        ma_phim: id,
      },
      include: {
        theloai: true,
        phim_dienvien: {
          select: {
            ma_dien_vien: true,
            character: true,
            dienVien: { select: { ten_dien_vien: true, avatar: true } },
          },
        },
        gioi_han_tuoi: { select: { ky_hieu: true, mo_ta: true } },
      },
    });
    console.log(phim?.ngay_phat_hanh.toString());
    return ensureFound(phim);
  }

  async layPhimSapChieu() {
    const phim = await this.prisma.phim.findMany({
      where: {
        trang_thai_toan_cuc: 2,
      },
      orderBy: [{ ngay_phat_hanh: 'asc' }, { do_pho_bien: 'desc' }],
      select: {
        ma_phim: true,
        ten_phim: true,
        theloai: true,
        anh_poster: true,
        gioi_han_tuoi: true,
        ngay_chieu_som: true,
        tong_diem_danh_gia: true,
        luot_danh_gia: true,
      },
    });
    return ensureFound(phim);
  }

  async layPhimDangHot() {
    const phim = await this.prisma.phim.findMany({
      orderBy: {
        do_pho_bien: 'desc', // sắp xếp giảm dần theo độ phổ biến
      },
      where: { phim_rapchieu: { some: { trang_thai: Status.DANG_CHIEU } } },
      take: 5,
      omit: {
        thoi_luong_phut: true,
        ngay_phat_hanh: true,
        link_trailer: true,
        anh_header: true,
        do_pho_bien: true,
        trang_thai_toan_cuc: true,
      },
      include: { theloai: true },
    });
    return ensureFound(phim);
  }
  constructor(private readonly prisma: PrismaService) {}

  async layPhimDangChieu() {
    const phim = await this.prisma.phim.findMany({
      where: {
        trang_thai_toan_cuc: 1,
      },
      orderBy: [{ ngay_phat_hanh: 'desc' }, { do_pho_bien: 'desc' }],
      select: {
        ma_phim: true,
        ten_phim: true,
        theloai: true,
        anh_poster: true,
        gioi_han_tuoi: true,
        ngay_chieu_som: true,
        tong_diem_danh_gia: true,
        luot_danh_gia: true,
      },
    });
    return ensureFound(phim);
  }
}
