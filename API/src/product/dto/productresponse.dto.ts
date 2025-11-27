import { IsString, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class ProductResponseDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id!: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  subcategoryId!: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  brandId?: string;

  @ApiProperty({
    example: 'Nike Air Max 90',
  })
  name!: string;

  @ApiProperty({
    example: 'Premium sneakers with excellent comfort',
  })
  description?: string;

  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
  })
  createdAt!: Date;

  @ApiProperty({
    example: '2024-01-15T10:30:00Z',
  })
  updatedAt!: Date;
}