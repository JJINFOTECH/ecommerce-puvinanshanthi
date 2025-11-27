import { IsString, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSizeDto {
  @ApiProperty({
    example: 'M',
    description: 'Size value (XS, S, M, L, XL, XXL)',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;
}
