import { ApiProperty } from '@nestjs/swagger';
import {
  IsUUID,
  IsNotEmpty,
  IsArray,
  ValidateNested,
  IsNumber,
  Min,
  IsString,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';

class OrderItemDto {
  @ApiProperty({
    description: 'Product ID',
    example: '123e4567-e89b-12d3-a456-426614174010',
  })
  @IsUUID()
  @IsNotEmpty()
  productId!: string;

  @ApiProperty({
    description: 'Size ID (optional)',
    example: '123e4567-e89b-12d3-a456-426614174003',
    required: false,
  })
  @IsUUID()
  @IsOptional()
  sizeId?: string;

  @ApiProperty({
    description: 'Color ID (optional)',
    example: '123e4567-e89b-12d3-a456-426614174004',
    required: false,
  })
  @IsUUID()
  @IsOptional()
  colorId?: string;

  @ApiProperty({
    description: 'Quantity',
    example: 2,
    minimum: 1,
  })
  @IsNumber()
  @Min(1)
  quantity!: number;
}

export class CreateOrderDto {
  @ApiProperty({
    description: 'User ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  @IsNotEmpty()
  userId!: string;

  @ApiProperty({
    description: 'Delivery Address ID',
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  @IsUUID()
  @IsNotEmpty()
  addressId!: string;

  @ApiProperty({
    description: 'Promo Code (optional)',
    example: 'SAVE10',
    required: false,
  })
  @IsString()
  @IsOptional()
  promoCode?: string;

  @ApiProperty({
    description: 'Shipping charge',
    example: 50,
    required: false,
    default: 0,
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  shippingCharge?: number;

  @ApiProperty({
    description: 'Order notes (optional)',
    example: 'Please deliver before 5 PM',
    required: false,
  })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiProperty({
    description: 'List of order items',
    type: [OrderItemDto],
    example: [
      {
        productId: '123e4567-e89b-12d3-a456-426614174010',
        sizeId: '123e4567-e89b-12d3-a456-426614174003',
        colorId: '123e4567-e89b-12d3-a456-426614174004',
        quantity: 2,
      },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  orderItems!: OrderItemDto[];
}
