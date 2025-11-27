import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsString, IsNumber, Min, IsOptional, IsUUID, IsInt } from 'class-validator';

export class AddCartItemDto {
  @ApiProperty({
    description: 'ID of the product being added to the cart',
    example: 'prod_12345',
    type: String,
  })
  @IsString()
  productId!: string;

  @ApiProperty({
    description: 'ID of the specific product variant',
    example: 'var_12345',
    type: String,
  })
  @IsString()
  productVariantId!: string;

  @ApiProperty({
    description: 'Number of items to add',
    example: 2,
    type: Number,
    minimum: 1,
  })
  @IsNumber()
  @Min(1)
  quantity!: number;

  @ApiProperty({
    description: 'Price per item (optional)',
    example: 499,
    type: Number,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  price?: number;
}

export class UpdateCartItemDto {
  @ApiProperty({
    description: 'ID of the product variant to update',
    example: 'var_12345',
    type: String,
  })
  @IsString()
  productVariantId!: string;

  @ApiProperty({
    description: 'New quantity to set for this item',
    example: 3,
    type: Number,
    minimum: 1,
  })
  @IsNumber()
  @Min(1)
  quantity!: number;
}


export class CheckoutDto {
  @ApiProperty({
    description: 'ID of the shipping address (required)',
    type: String,
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID()
  addressId!: string;

  @ApiProperty({
    description: 'If provided, perform a direct buy of this product (fallback to cart if omitted).',
    example: 'prod_12345',
    required: false,
  })
  @IsOptional()
  @IsString()
  productId?: string;

  @ApiProperty({
    description: 'Prefered variant for direct buy (optional if productId given — service will pick default variant if absent).',
    example: 'var_12345',
    required: false,
  })
  @IsOptional()
  @IsString()
  productVariantId?: string;

  @ApiProperty({
    description: 'Quantity for direct-buy. Required when productId is provided.',
    example: 1,
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  quantity?: number;
}