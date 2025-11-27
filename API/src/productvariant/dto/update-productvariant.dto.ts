import { IsString, IsNumber, IsOptional, IsInt, Min, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProductVariantDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174003',
    description: 'Size ID',
    required: false,
  })
  @IsOptional()
  @IsString()
  sizeId?: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174004',
    description: 'Color ID',
    required: false,
  })
  @IsOptional()
  @IsString()
  colorId?: string;

  @ApiProperty({
    example: 'NIKE-AIR-MAX-M-RED',
    description: 'Stock Keeping Unit',
    required: false,
  })
  @IsOptional()
  @IsString()
  sku?: string;

  @ApiProperty({
    example: 89.99,
    description: 'Price of the product variant',
    required: false,
    minimum: 0,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;

  @ApiProperty({
    example: 40,
    description: 'Stock quantity',
    required: false,
    minimum: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;
}
