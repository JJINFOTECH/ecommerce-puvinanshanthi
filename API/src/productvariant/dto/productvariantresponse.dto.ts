import { IsString, IsNumber, IsOptional, IsInt, Min, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class ProductVariantResponseDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174010',
  })
  id!: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174005',
  })
  productId!: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174003',
  })
  sizeId?: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174004',
  })
  colorId?: string;

  @ApiProperty({
    example: 'NIKE-AIR-MAX-M-RED',
  })
  sku?: string;

  @ApiProperty({
    example: 99.99,
  })
  price!: number;

  @ApiProperty({
    example: 50,
  })
  stock!: number;

  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
  })
  createdAt!: Date;

  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
  })
  updatedAt!: Date;
}