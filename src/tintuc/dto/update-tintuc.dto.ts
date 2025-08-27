import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateTintucDto {

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString({ message: 'tieu_de phải là chuỗi ký tự' })
  tieu_de: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString({ message: 'tac_gia phải là chuỗi ký tự' })
  tac_gia: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  ngay_tao: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString({ message: 'mo_ta phải là chuỗi ký tự' })
  mo_ta: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString({ message: 'hinh_anh phải là chuỗi ký tự' })
  hinh_anh: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString({ message: 'url_chi_tiet phải là chuỗi ký tự' })
  url_chi_tiet: string;
}
