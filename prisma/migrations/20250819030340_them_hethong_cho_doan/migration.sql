/*
  Warnings:

  - Added the required column `ma_he_thong` to the `DoAn` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `doan` ADD COLUMN `ma_he_thong` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `DoAn` ADD CONSTRAINT `DoAn_ma_he_thong_fkey` FOREIGN KEY (`ma_he_thong`) REFERENCES `HeThongRap`(`ma_he_thong`) ON DELETE RESTRICT ON UPDATE CASCADE;
