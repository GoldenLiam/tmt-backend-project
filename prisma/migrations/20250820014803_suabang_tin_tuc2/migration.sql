/*
  Warnings:

  - The primary key for the `tintuc` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `author` on the `tintuc` table. All the data in the column will be lost.
  - You are about to drop the column `date` on the `tintuc` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `tintuc` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `tintuc` table. All the data in the column will be lost.
  - You are about to drop the column `img` on the `tintuc` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `tintuc` table. All the data in the column will be lost.
  - You are about to drop the column `url` on the `tintuc` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[url_chi_tiet]` on the table `TinTuc` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `ma_tin_tuc` to the `TinTuc` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tieu_de` to the `TinTuc` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `TinTuc_url_key` ON `tintuc`;

-- AlterTable
ALTER TABLE `tintuc` DROP PRIMARY KEY,
    DROP COLUMN `author`,
    DROP COLUMN `date`,
    DROP COLUMN `description`,
    DROP COLUMN `id`,
    DROP COLUMN `img`,
    DROP COLUMN `title`,
    DROP COLUMN `url`,
    ADD COLUMN `hinh_anh` VARCHAR(191) NULL,
    ADD COLUMN `ma_tin_tuc` INTEGER NOT NULL,
    ADD COLUMN `mo_ta` VARCHAR(2000) NULL,
    ADD COLUMN `ngay_tao` DATETIME(3) NULL,
    ADD COLUMN `tac_gia` VARCHAR(191) NULL,
    ADD COLUMN `tieu_de` VARCHAR(191) NOT NULL,
    ADD COLUMN `url_chi_tiet` VARCHAR(191) NULL,
    ADD PRIMARY KEY (`ma_tin_tuc`);

-- CreateIndex
CREATE UNIQUE INDEX `TinTuc_url_chi_tiet_key` ON `TinTuc`(`url_chi_tiet`);
