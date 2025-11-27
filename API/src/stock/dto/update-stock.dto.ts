import { IsOptional, IsInt, Min, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateStockDto {
  @ApiProperty({
    example: 150,
    description: 'Updated stock quantity',
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  quantity?: number;

  @ApiProperty({
    example: 'Premium Cotton T-Shirt',
    description: 'Product name (for reference only, not used in update)',
    required: false,
  })
  @IsOptional()
  @IsString()
  productName?: string;

  @ApiProperty({
    example: 'Stock adjustment after inventory audit',
    description: 'Reason for stock update',
    required: false,
  })
  @IsOptional()
  @IsString()
  reason?: string;
}