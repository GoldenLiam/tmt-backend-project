-- DropForeignKey
ALTER TABLE `phim_dienvien` DROP FOREIGN KEY `Phim_DienVien_ma_phim_fkey`;

-- DropForeignKey
ALTER TABLE `phim_rapchieu` DROP FOREIGN KEY `Phim_RapChieu_ma_phim_fkey`;

-- DropForeignKey
ALTER TABLE `suatchieu` DROP FOREIGN KEY `SuatChieu_ma_phim_fkey`;

-- DropIndex
DROP INDEX `SuatChieu_ma_phim_fkey` ON `suatchieu`;

-- AddForeignKey
ALTER TABLE `Phim_DienVien` ADD CONSTRAINT `Phim_DienVien_ma_phim_fkey` FOREIGN KEY (`ma_phim`) REFERENCES `Phim`(`ma_phim`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Phim_RapChieu` ADD CONSTRAINT `Phim_RapChieu_ma_phim_fkey` FOREIGN KEY (`ma_phim`) REFERENCES `Phim`(`ma_phim`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SuatChieu` ADD CONSTRAINT `SuatChieu_ma_phim_fkey` FOREIGN KEY (`ma_phim`) REFERENCES `Phim`(`ma_phim`) ON DELETE CASCADE ON UPDATE CASCADE;
