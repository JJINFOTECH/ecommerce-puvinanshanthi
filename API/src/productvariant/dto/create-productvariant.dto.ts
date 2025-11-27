import { IsString, IsNumber, IsOptional, IsInt, Min, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductVariantDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174005',
    description: 'Product ID - Must exist in database',
  })
  @IsString()
  @IsNotEmpty()
  productId!: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174003',
    description: 'Size ID - Optional, must exist if provided',
    required: false,
  })
  @IsOptional()
  @IsString()
  sizeId?: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174004',
    description: 'Color ID - Optional, must exist if provided',
    required: false,
  })
  @IsOptional()
  @IsString()
  colorId?: string;

  @ApiProperty({
    example: 'NIKE-AIR-MAX-M-RED',
    description: 'Stock Keeping Unit - Must be unique',
    required: false,
  })
  @IsOptional()
  @IsString()
  sku?: string;

  @ApiProperty({
    example: 99.99,
    description: 'Price of the product variant',
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  price!: number;

  @ApiProperty({
    example: 50,
    description: 'Stock quantity - Must be 0 or positive',
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;
}


