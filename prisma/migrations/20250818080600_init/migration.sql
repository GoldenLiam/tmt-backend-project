-- CreateTable
CREATE TABLE `user` (
    `ma_user` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `mat_khau` VARCHAR(191) NOT NULL,
    `ho_ten` VARCHAR(191) NULL,
    `role` ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    `so_dien_thoai` VARCHAR(191) NULL,
    `ngay_sinh` DATETIME(3) NULL,
    `dia_chi` VARCHAR(191) NULL,
    `refreshToken` LONGTEXT NULL,

    UNIQUE INDEX `user_email_key`(`email`),
    PRIMARY KEY (`ma_user`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Phim` (
    `ma_phim` INTEGER NOT NULL,
    `ma_gioi_han_tuoi` INTEGER NOT NULL,
    `ten_phim` VARCHAR(200) NOT NULL,
    `thoi_luong_phut` INTEGER NULL,
    `ngay_phat_hanh` DATETIME(3) NOT NULL,
    `ngay_chieu_som` DATETIME(3) NULL,
    `link_trailer` VARCHAR(1000) NULL,
    `anh_header` VARCHAR(1000) NULL,
    `anh_poster` VARCHAR(1000) NULL,
    `tom_tat` VARCHAR(4000) NULL,
    `kieu_ngon_ngu` JSON NOT NULL,

    PRIMARY KEY (`ma_phim`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Phim_DienVien` (
    `ma_phim` INTEGER NOT NULL,
    `ma_dien_vien` INTEGER NOT NULL,
    `character` VARCHAR(191) NULL,

    PRIMARY KEY (`ma_phim`, `ma_dien_vien`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `GioiHanTuoi` (
    `ma_gioi_han_tuoi` INTEGER NOT NULL AUTO_INCREMENT,
    `ky_hieu` VARCHAR(191) NOT NULL,
    `mo_ta` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`ma_gioi_han_tuoi`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TheLoai` (
    `ma_the_loai` INTEGER NOT NULL,
    `ten_the_loai` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`ma_the_loai`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DienVien` (
    `ma_dien_vien` INTEGER NOT NULL,
    `ten_dien_vien` VARCHAR(191) NULL,
    `avatar` VARCHAR(191) NULL,

    PRIMARY KEY (`ma_dien_vien`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HeThongRap` (
    `ma_he_thong` INTEGER NOT NULL AUTO_INCREMENT,
    `ten_he_thong` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`ma_he_thong`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `RapChieu` (
    `ma_rap` INTEGER NOT NULL AUTO_INCREMENT,
    `ma_he_thong` INTEGER NOT NULL,
    `ten_rap` VARCHAR(200) NOT NULL,
    `dia_chi` VARCHAR(200) NOT NULL,

    PRIMARY KEY (`ma_rap`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Phim_RapChieu` (
    `ma_phim` INTEGER NOT NULL,
    `ma_rap` INTEGER NOT NULL,
    `trang_thai` ENUM('ĐANG CHIẾU', 'SẮP CHIẾU', 'NGƯNG CHIẾU') NOT NULL,
    `ngay_ket_thuc` DATETIME(3) NOT NULL,

    PRIMARY KEY (`ma_phim`, `ma_rap`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PhongChieu` (
    `ma_phong` INTEGER NOT NULL AUTO_INCREMENT,
    `ma_rap` INTEGER NOT NULL,
    `so_phong` VARCHAR(5) NOT NULL,
    `ma_loai_suat` INTEGER NOT NULL,

    PRIMARY KEY (`ma_phong`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LoaiSuat` (
    `ma_loai_suat` INTEGER NOT NULL AUTO_INCREMENT,
    `ten_loai_suat` VARCHAR(191) NOT NULL,
    `phu_phi` DOUBLE NOT NULL,

    PRIMARY KEY (`ma_loai_suat`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LoaiGhe` (
    `ma_loai_ghe` INTEGER NOT NULL AUTO_INCREMENT,
    `ten_loai_ghe` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`ma_loai_ghe`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HeThongRap_LoaiGhe` (
    `ma_loai_ghe` INTEGER NOT NULL,
    `ma_he_thong` INTEGER NOT NULL,
    `gia_tien` DOUBLE NOT NULL,

    PRIMARY KEY (`ma_loai_ghe`, `ma_he_thong`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Ghe` (
    `ma_ghe` INTEGER NOT NULL AUTO_INCREMENT,
    `ma_loai_ghe` INTEGER NOT NULL,
    `ma_phong` INTEGER NOT NULL,
    `vi_tri_ghe` VARCHAR(10) NOT NULL,

    PRIMARY KEY (`ma_ghe`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SuatChieu` (
    `ma_suat_chieu` INTEGER NOT NULL AUTO_INCREMENT,
    `ma_phim` INTEGER NOT NULL,
    `ma_phong` INTEGER NOT NULL,
    `thoi_gian_chieu` DATETIME(3) NOT NULL,
    `thoi_gian_ket_thuc` DATETIME(3) NOT NULL,

    PRIMARY KEY (`ma_suat_chieu`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_PhimToTheLoai` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_PhimToTheLoai_AB_unique`(`A`, `B`),
    INDEX `_PhimToTheLoai_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Phim` ADD CONSTRAINT `Phim_ma_gioi_han_tuoi_fkey` FOREIGN KEY (`ma_gioi_han_tuoi`) REFERENCES `GioiHanTuoi`(`ma_gioi_han_tuoi`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Phim_DienVien` ADD CONSTRAINT `Phim_DienVien_ma_phim_fkey` FOREIGN KEY (`ma_phim`) REFERENCES `Phim`(`ma_phim`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Phim_DienVien` ADD CONSTRAINT `Phim_DienVien_ma_dien_vien_fkey` FOREIGN KEY (`ma_dien_vien`) REFERENCES `DienVien`(`ma_dien_vien`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `RapChieu` ADD CONSTRAINT `RapChieu_ma_he_thong_fkey` FOREIGN KEY (`ma_he_thong`) REFERENCES `HeThongRap`(`ma_he_thong`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Phim_RapChieu` ADD CONSTRAINT `Phim_RapChieu_ma_phim_fkey` FOREIGN KEY (`ma_phim`) REFERENCES `Phim`(`ma_phim`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Phim_RapChieu` ADD CONSTRAINT `Phim_RapChieu_ma_rap_fkey` FOREIGN KEY (`ma_rap`) REFERENCES `RapChieu`(`ma_rap`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PhongChieu` ADD CONSTRAINT `PhongChieu_ma_rap_fkey` FOREIGN KEY (`ma_rap`) REFERENCES `RapChieu`(`ma_rap`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PhongChieu` ADD CONSTRAINT `PhongChieu_ma_loai_suat_fkey` FOREIGN KEY (`ma_loai_suat`) REFERENCES `LoaiSuat`(`ma_loai_suat`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HeThongRap_LoaiGhe` ADD CONSTRAINT `HeThongRap_LoaiGhe_ma_loai_ghe_fkey` FOREIGN KEY (`ma_loai_ghe`) REFERENCES `LoaiGhe`(`ma_loai_ghe`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HeThongRap_LoaiGhe` ADD CONSTRAINT `HeThongRap_LoaiGhe_ma_he_thong_fkey` FOREIGN KEY (`ma_he_thong`) REFERENCES `HeThongRap`(`ma_he_thong`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Ghe` ADD CONSTRAINT `Ghe_ma_loai_ghe_fkey` FOREIGN KEY (`ma_loai_ghe`) REFERENCES `LoaiGhe`(`ma_loai_ghe`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Ghe` ADD CONSTRAINT `Ghe_ma_phong_fkey` FOREIGN KEY (`ma_phong`) REFERENCES `PhongChieu`(`ma_phong`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SuatChieu` ADD CONSTRAINT `SuatChieu_ma_phim_fkey` FOREIGN KEY (`ma_phim`) REFERENCES `Phim`(`ma_phim`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SuatChieu` ADD CONSTRAINT `SuatChieu_ma_phong_fkey` FOREIGN KEY (`ma_phong`) REFERENCES `PhongChieu`(`ma_phong`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_PhimToTheLoai` ADD CONSTRAINT `_PhimToTheLoai_A_fkey` FOREIGN KEY (`A`) REFERENCES `Phim`(`ma_phim`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_PhimToTheLoai` ADD CONSTRAINT `_PhimToTheLoai_B_fkey` FOREIGN KEY (`B`) REFERENCES `TheLoai`(`ma_the_loai`) ON DELETE CASCADE ON UPDATE CASCADE;
