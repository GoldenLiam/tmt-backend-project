import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Status } from '@prisma/client';
import { firstValueFrom } from 'rxjs';
import { PrismaService } from 'src/prisma/prisma.service';
import axios from 'axios';
import * as cheerio from 'cheerio';

export type TinTuc = {
  id: number;
  title: string;
  author: string;
  date: string;
  description: string;
  img: string;
  url: string;
};

@Injectable()
export class FetchService {
  constructor(
    private readonly httpService: HttpService,
    private readonly prismaService: PrismaService,
    private readonly config: ConfigService,
  ) {}

  private readonly url = 'https://moveek.com/tin-tuc/?page=1';

  async getNews(): Promise<void> {
    const { data } = await axios.get(this.url);
    const $ = cheerio.load(data);

    const list: TinTuc[] = [];

    $('.article').each((_, el) => {
      const row = $(el).find('.row');

      // href gốc
      const href = row.find('a').first().attr('href') || '';
      const url = `https://moveek.com${href}`;

      // id
      const id =
        Number.parseInt(href.split('/').filter(Boolean).pop() || '') || 0;

      // title
      const title = row.find('.col h4 a').text().trim();

      // author
      const author = row.find('p a').first().text().trim();

      // date
      const date = row.find('time').attr('datetime') || '';

      // description
      const description = row.find('p').last().text().trim();

      // img
      let img = row.find('a img').attr('data-src') || '';
      if (img.includes('/small/')) {
        img = img.replace('/small/', '/large/'); // đổi small -> large
      }

      list.push({
        id,
        title,
        author,
        date,
        description,
        img,
        url,
      });
    });
    for (const news of list) {
      const ngayTao = new Date(news.date);
      // Trừ 7 tiếng
      // const ngayTao = new Date(ngayTaoUTC.getTime() - 7 * 60 * 60 * 1000);
      await this.prismaService.tinTuc.upsert({
        where: { ma_tin_tuc: news.id },
        update: {}, // không update gì nếu đã tồn tại
        create: {
          ma_tin_tuc: news.id,
          tieu_de: news.title,
          tac_gia: news.author,
          ngay_tao: ngayTao,
          mo_ta: news.description,
          hinh_anh: news.img,
          url_chi_tiet: news.url,
        },
      });
    }
  }

  async getMovie() {
    const baseUrl = this.config.get<string>('TMDBURL');
    const apiKey = this.config.get<string>('TMDBAPI_KEY');

    const nowPlayingUrl = `${baseUrl}/movie/now_playing?language=en-US&page=1&region=vn`;
    const upcomingUrl = `${baseUrl}/movie/upcoming?language=en-US&page=1&region=vn`;

    // Lấy dữ liệu song song
    const [nowPlayingRes, upcomingRes] = await Promise.all([
      firstValueFrom(
        this.httpService.get(nowPlayingUrl, {
          headers: { Authorization: `${apiKey}` },
        }),
      ),
      firstValueFrom(
        this.httpService.get(upcomingUrl, {
          headers: { Authorization: `${apiKey}` },
        }),
      ),
    ]);

    const movies = [...nowPlayingRes.data.results, ...upcomingRes.data.results];

    // Lấy danh sách rạp
    const listMaRap = await this.prismaService.rapChieu.findMany({
      select: { ma_rap: true },
    });
    let phim: any = [];

    await Promise.all(
      movies.map(async (item) => {
        // Lấy chi tiết movie
        const detailRes = await firstValueFrom(
          this.httpService.get(`${baseUrl}/movie/${item.id}?language=en-US`, {
            headers: { Authorization: `${apiKey}` },
          }),
        );
        const detail = detailRes.data;
        const ngayPhatHanh = new Date(item.release_date);
        // Trừ 7 tiếng
        // const ngayPhatHanh = new Date(
        //   ngayPhatHanhUTC.getTime() - 7 * 60 * 60 * 1000,
        // );
        const today = new Date();
        const runtime = detail.runtime ?? 0;

        // Lấy trailer
        const trailerRes = await firstValueFrom(
          this.httpService.get(
            `${baseUrl}/movie/${item.id}/videos?language=en-US`,
            {
              headers: { Authorization: `${apiKey}` },
            },
          ),
        );
        const linkTrailer = trailerRes.data.results.find(
          (v) => v.type === 'Trailer',
        )?.key
          ? `https://www.youtube.com/watch?v=${trailerRes.data.results.find((v) => v.type === 'Trailer')?.key}`
          : null;

        // Upsert Phim
        phim = await this.prismaService.phim.upsert({
          where: { ma_phim: item.id },
          update: {},
          create: {
            ma_phim: item.id,
            ten_phim: item.title,
            thoi_luong_phut: runtime,
            ngay_phat_hanh: ngayPhatHanh,
            anh_header: item.backdrop_path ?? null,
            anh_poster: item.poster_path ?? null,
            tom_tat: item.overview,
            link_trailer: linkTrailer,
            ma_gioi_han_tuoi: 12,
            do_pho_bien: item.popularity,
            theloai: {
              connect: item.genre_ids.map((id) => ({ ma_the_loai: id })),
            },
          },
        });

        // Upsert phim_RapChieu + chỉ tạo suất chiếu cho phim mới
        await Promise.all(
          listMaRap.map(async (maRap) => {
            const ngayKetThuc = this.getRandomEndDate(ngayPhatHanh);

            const status: Status =
              today > ngayKetThuc
                ? Status.NGUNG_CHIEU
                : today <= ngayKetThuc && today >= ngayPhatHanh
                  ? Status.DANG_CHIEU
                  : Status.SAP_CHIEU;

            //Tạo dữ liệu cho phim, rạp chiếu và cập nhập trạng thái
            await this.prismaService.phim_RapChieu.upsert({
              where: {
                ma_phim_ma_rap: { ma_phim: item.id, ma_rap: maRap.ma_rap },
              },
              create: {
                ma_phim: item.id,
                ma_rap: maRap.ma_rap,
                ngay_ket_thuc: ngayKetThuc,
                trang_thai: status,
              },
              update: { trang_thai: status },
            });
          }),
        );

        // Upsert DienVien
        const creditRes = await firstValueFrom(
          this.httpService.get(
            `${baseUrl}/movie/${item.id}/credits?language=en-US`,
            {
              headers: { Authorization: `${apiKey}` },
            },
          ),
        );

        const cast = creditRes.data.cast
          .slice(0, 10)
          .filter((c) => c.known_for_department === 'Acting');

        await Promise.all(
          cast.map(async (credit) => {
            await this.prismaService.dienVien.upsert({
              where: { ma_dien_vien: credit.id },
              update: {
                ten_dien_vien: credit.name,
                avatar: credit.profile_path ?? null,
              },
              create: {
                ma_dien_vien: credit.id,
                ten_dien_vien: credit.name,
                avatar: credit.profile_path ?? null,
              },
            });

            await this.prismaService.phim_DienVien.upsert({
              where: {
                ma_phim_ma_dien_vien: {
                  ma_phim: item.id,
                  ma_dien_vien: credit.id,
                },
              },
              update: { character: credit.character ?? null },
              create: {
                ma_phim: item.id,
                ma_dien_vien: credit.id,
                character: credit.character ?? null,
              },
            });
          }),
        );
      }),
    );

    await Promise.all(
      listMaRap.map( (maRap) => this.taoSuatChieu(maRap.ma_rap)),
    );
    // this.taoSuatChieu(15);

    //update trạng thái toàn cục cho Phim
    const now = new Date();

    // Lấy tất cả phim cùng lịch chiếu để tính trạng thái
    const allPhim = await this.prismaService.phim.findMany({
      include: {
        phim_rapchieu: true,
      },
    });

    await Promise.all(
      allPhim.map((phim) => {
        let newStatus: number;

        if (
          phim.phim_rapchieu.some(
            (rap) =>
              rap.ngay_ket_thuc >= now && rap.trang_thai === Status.DANG_CHIEU,
          )
        ) {
          newStatus = 1;
        } else if (phim.phim_rapchieu.every((rap) => rap.ngay_ket_thuc < now)) {
          newStatus = 3;
        } else {
          newStatus = 2;
        }

        return this.prismaService.phim.update({
          where: { ma_phim: phim.ma_phim },
          data: { trang_thai_toan_cuc: newStatus },
        });
      }),
    );
  }

  async taoSuatChieu(maRap: number) {
    const startHour = 8; // giờ bắt đầu chiếu
    const endHour = 23; // giờ kết thúc
    const breakTime = 20; // phút nghỉ giữa suất

    // Lấy danh sách phim đang chiếu ở rạp
    const phimRap = await this.prismaService.phim_RapChieu.findMany({
      where: {
        ma_rap: maRap,
        trang_thai: Status.DANG_CHIEU,
      },
      include: {
        phim: true,
      },
    });

    if (phimRap.length === 0) return;

    // Xác định ngày phát hành nhỏ nhất và ngày kết thúc lớn nhất
    const minRelease = new Date(
      Math.min(...phimRap.map((p) => +new Date(p.phim.ngay_phat_hanh))),
    );
    const maxEnd = new Date(
      Math.max(...phimRap.map((p) => +new Date(p.ngay_ket_thuc))),
    );

    // Lấy danh sách phòng chiếu trong rạp
    const phongChieu = await this.prismaService.phongChieu.findMany({
      where: { ma_rap: maRap },
    });

    // // Hàm tiện ích tạo các khung giờ trong ngày
    // const taoKhungGio = (runtime: number) => {
    //   const slots: Date[] = [];
    //   let current = new Date(minRelease);
    //   current.setHours(startHour, 0, 0, 0);

    //   while (current.getHours() < endHour) {
    //     slots.push(new Date(current));
    //     current = new Date(current.getTime() + (runtime + breakTime) * 60000);
    //   }
    //   return slots;
    // };

    // Lặp qua từng ngày trong khoảng
    for (
      let day = new Date(minRelease);
      day <= maxEnd;
      day.setDate(day.getDate() + 1)
    ) {
      const today = new Date(day);

      // Lọc phim chiếu hôm nay
      const phimHomNay = phimRap.filter(
        (p) => p.phim.ngay_phat_hanh <= today && p.ngay_ket_thuc > today, // phim đang trong khoảng
      );

      if (phimHomNay.length === 0) continue;

      // Lọc phim mới phát hành trong ngày
      const phimMoi = phimHomNay.filter(
        (p) => p.phim.ngay_phat_hanh.toDateString() === today.toDateString(),
      );

      // Phân bố suất chiếu theo từng phòng
      for (const phong of phongChieu) {
        const slots: Date[] = [];
        let current = new Date(today);
        current.setHours(startHour, 0, 0, 0);

        while (
          current.getHours() < endHour &&
          current.getDate() === today.getDate()
        ) {
          slots.push(new Date(current));
          current = new Date(current.getTime() + (120 + breakTime) * 60000);
        }

        let idx = 0;
        for (const slot of slots) {
          let phimChon;

          if (phimMoi.length > 0 && idx % 2 === 0) {
            // phim mới chiếm 50%
            phimChon = phimMoi[idx % phimMoi.length];
          } else {
            phimChon = phimHomNay[idx % phimHomNay.length];
          }

          const runtime =
            phimChon.phim.thoi_luong_phut == 0
              ? 120
              : phimChon.phim.thoi_luong_phut;
          const thoiGianKetThuc = new Date(
            slot.getTime() + (runtime + breakTime) * 60000,
          );

          // ❌ bỏ nếu vượt quá 23h
          if (thoiGianKetThuc.getHours() >= endHour) continue;

          // ✅ check trùng suất
          const overlap = await this.prismaService.suatChieu.findFirst({
            where: {
              ma_phong: phong.ma_phong,
              thoi_gian_chieu: { lte: thoiGianKetThuc },
              thoi_gian_ket_thuc: { gte: slot },
            },
          });

          if (!overlap) {
            await this.prismaService.suatChieu.create({
              data: {
                ma_phim: phimChon.ma_phim,
                ma_phong: phong.ma_phong,
                thoi_gian_chieu: slot,
                thoi_gian_ket_thuc: thoiGianKetThuc,
              },
            });
          }

          idx++;
        }
      }
    }
  }

  getRandomEndDate(startDate: Date, minWeeks = 2, maxWeeks = 4) {
    const minDays = minWeeks * 7; // 14
    const maxDays = maxWeeks * 7; // 28
    const randomDays =
      Math.floor(Math.random() * (maxDays - minDays + 1)) + minDays;

    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + randomDays);
    return endDate;
  }

  async getSubData() {
    await this.prismaService.phim.deleteMany();
    await this.prismaService.tinTuc.deleteMany();
    // console.log('dfdfdf');
  }
}
