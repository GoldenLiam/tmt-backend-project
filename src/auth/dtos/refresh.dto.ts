import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsNumberString, IsOptional, IsString, MinLength } from 'class-validator';

export class TokenDTO {

  @IsNotEmpty()
  @ApiProperty({required:true})
  refreshToken: string;

}