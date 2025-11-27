import { IsString, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBrandDto {
  @ApiProperty({
    example: 'saree',
    description: 'saree name',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 'sarees from kanchipuram',
    description: 'Brand description',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;
}