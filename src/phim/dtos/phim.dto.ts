import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsDateString, IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';

export class PhimDTO {
  @ApiProperty({ required: false })
  @IsOptional()
  ten_phim?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt({ message: 'ma_gioi_han_tuoi phải là số nguyên' })
  @Max(17, { message: 'ma_gioi_han_tuoi trong khoảng 12 -> 17' })
  @Min(12, { message: 'ma_gioi_han_tuoi trong khoảng 12 -> 17' })
  ma_gioi_han_tuoi?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  ngay_chieu_som?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  tom_tat?: String;

  @ApiProperty({ required: false })
  @IsIn([1, 2, 3], { message: 'trang_thai_toan_cuc chỉ nhận giá trị number: 1 hoặc 2 hoặc 3 !' })
  @IsOptional()
  trang_thai_toan_cuc?: number;
}
