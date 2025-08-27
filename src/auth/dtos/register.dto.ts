import { ApiBody, ApiProperty } from '@nestjs/swagger';
import { IsDate, IsDateString, IsEmail, IsNotEmpty, IsNumberString, IsOptional, MinLength } from 'class-validator';

export class DangKyDTO {
  @IsEmail({}, { message: (args) => `${args.property} không đúng kiểu !` })
  @IsNotEmpty({ message: 'email là trường bắt bắt buộc' })
  @ApiProperty()
  email: string;

  @MinLength(6, { message: 'mat_khau phải có tối thiểu 6 kí tự !' })
  @IsNotEmpty({ message: 'mat_khau không để trống !' })
  @ApiProperty()
  mat_khau: string;

  @IsOptional({})
  @ApiProperty({ required: false })
  ho_ten?: string;

  @IsOptional()
  @ApiProperty({ required: false })
  @IsNumberString({},{message:"Số điện thoại không đúng kiểu !"})
  so_dien_thoai?: string;

  @IsOptional()
  @ApiProperty({ required: false ,example:"2000-05-22"})
  @IsDateString({},{message:"Ngày không đúng kiểu"})
  ngay_sinh?: Date;

  @IsOptional()
  @ApiProperty({ required: false })
  dia_chi?: string;
}
