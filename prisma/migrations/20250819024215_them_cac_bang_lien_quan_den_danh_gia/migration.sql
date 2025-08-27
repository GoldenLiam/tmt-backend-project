-- AlterTable
ALTER TABLE `phim` ADD COLUMN `luot_danh_gia` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `tong_diem_danh_gia` DOUBLE NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE `DatVe` (
    `ma_dat_ve` INTEGER NOT NULL AUTO_INCREMENT,
    `ma_suat_chieu` INTEGER NOT NULL,
    `ma_user` INTEGER NOT NULL,
    `gia_ve_final` DOUBLE NOT NULL,
    `ngay_gio_tao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`ma_dat_ve`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DoAn` (
    `ma_do_an` INTEGER NOT NULL AUTO_INCREMENT,
    `ten_combo` VARCHAR(100) NOT NULL,
    `mo_ta` VARCHAR(1000) NULL,
    `gia` INTEGER NOT NULL,

    PRIMARY KEY (`ma_do_an`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DatVe_DoAn` (
    `ma_dat_ve` INTEGER NOT NULL,
    `ma_do_an` INTEGER NOT NULL,
    `so_luong` INTEGER NOT NULL,

    PRIMARY KEY (`ma_dat_ve`, `ma_do_an`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DanhGia` (
    `ma_danh_gia` INTEGER NOT NULL AUTO_INCREMENT,
    `ma_phim` INTEGER NOT NULL,
    `ma_user` INTEGER NOT NULL,
    `diem_danh_gia` DOUBLE NOT NULL,
    `noi_dung` VARCHAR(2000) NOT NULL,
    `ngay_danh_gia` DATE NOT NULL,

    PRIMARY KEY (`ma_danh_gia`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_DatVeToGhe` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_DatVeToGhe_AB_unique`(`A`, `B`),
    INDEX `_DatVeToGhe_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `DatVe` ADD CONSTRAINT `DatVe_ma_user_fkey` FOREIGN KEY (`ma_user`) REFERENCES `User`(`ma_user`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DatVe` ADD CONSTRAINT `DatVe_ma_suat_chieu_fkey` FOREIGN KEY (`ma_suat_chieu`) REFERENCES `SuatChieu`(`ma_suat_chieu`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DatVe_DoAn` ADD CONSTRAINT `DatVe_DoAn_ma_dat_ve_fkey` FOREIGN KEY (`ma_dat_ve`) REFERENCES `DatVe`(`ma_dat_ve`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DatVe_DoAn` ADD CONSTRAINT `DatVe_DoAn_ma_do_an_fkey` FOREIGN KEY (`ma_do_an`) REFERENCES `DoAn`(`ma_do_an`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DanhGia` ADD CONSTRAINT `DanhGia_ma_phim_fkey` FOREIGN KEY (`ma_phim`) REFERENCES `Phim`(`ma_phim`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DanhGia` ADD CONSTRAINT `DanhGia_ma_user_fkey` FOREIGN KEY (`ma_user`) REFERENCES `User`(`ma_user`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_DatVeToGhe` ADD CONSTRAINT `_DatVeToGhe_A_fkey` FOREIGN KEY (`A`) REFERENCES `DatVe`(`ma_dat_ve`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_DatVeToGhe` ADD CONSTRAINT `_DatVeToGhe_B_fkey` FOREIGN KEY (`B`) REFERENCES `Ghe`(`ma_ghe`) ON DELETE CASCADE ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `user` RENAME INDEX `user_email_key` TO `User_email_key`;
