import { IsString, IsOptional, IsNotEmpty, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStockDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'Product ID - Required if productVariantId is not provided',
    required: false,
  })
  @IsOptional()
  @IsString()
  productId?: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174001',
    description: 'Product Variant ID - Required if productId is not provided',
    required: false,
  })
  @IsOptional()
  @IsString()
  productVariantId?: string;

  @ApiProperty({
    example: 100,
    description: 'Stock quantity',
    minimum: 0,
  })
  @IsInt()
  @Min(0)
  quantity!: number;
}

export class StockMovementDto {
  @ApiProperty({
    example: 'IN',
    description: 'Movement type: IN, OUT, ADJUSTMENT, RETURN, DAMAGED',
    enum: ['IN', 'OUT', 'ADJUSTMENT', 'RETURN', 'DAMAGED'],
  })
  @IsString()
  @IsNotEmpty()
  movementType!: string;

  @ApiProperty({
    example: 50,
    description: 'Quantity to add/remove/adjust',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  quantity!: number;

  @ApiProperty({
    example: 'Reason for stock change',
    description: 'Reason for stock movement (optional)',
    required: false,
  })
  @IsOptional()
  @IsString()
  reason?: string;
}

export class ReserveStockDto {
  @ApiProperty({
    example: 5,
    description: 'Quantity to reserve',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  quantity!: number;

  @ApiProperty({
    example: 'ORD-2024-12345',
    description: 'Order reference (optional)',
    required: false,
  })
  @IsOptional()
  @IsString()
  reference?: string;
}