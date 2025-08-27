/*
  Warnings:

  - A unique constraint covering the columns `[ma_phim,ma_phong,thoi_gian_chieu]` on the table `SuatChieu` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `SuatChieu_ma_phim_ma_phong_thoi_gian_chieu_key` ON `SuatChieu`(`ma_phim`, `ma_phong`, `thoi_gian_chieu`);
