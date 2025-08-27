import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsNumberString, IsOptional, IsString, MinLength } from 'class-validator';

export class DangNhapDTO {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty()
  email: string;

  @IsNumberString()
  @MinLength(6)
  @IsNotEmpty()
  @ApiProperty()
  mat_khau: string;
}