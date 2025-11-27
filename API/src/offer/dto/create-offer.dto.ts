import { IsString, IsNotEmpty, IsEnum, IsOptional, IsDateString, IsNumber, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum OfferType {
  PROMO_CODE = 'Promo Code',
  SPECIAL_OFFER = 'Special Offer',
}

export enum TargetType {
  CUSTOMER = 'Customer',
  GENERAL = 'General',
  BULK_CUSTOMER = 'Bulk Customer',
}

export enum Target {
  MEN = 'Men',
  WOMEN = 'Women',
  ALL = 'All',
}

export class CreateOfferDto {
  @ApiProperty({ example: 'Diwali Special Offer' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Promo Code', enum: OfferType })
  @IsEnum(OfferType)
  @IsNotEmpty()
  offerType!: OfferType;

  @ApiProperty({ example: 'Men' })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiProperty({ example: '12345', required: false })
  @IsString()
  @IsOptional()
  customerId?: string;

  @ApiProperty({ example: 'Customer', enum: TargetType })
  @IsEnum(TargetType)
  @IsNotEmpty()
  targetType!: TargetType;

  @ApiProperty({ example: 100 })
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  quantity!: number;

  @ApiProperty({ example: 'Buy 2 Get 1 Free' })
  @IsString()
  @IsNotEmpty()
  quantityOffer!: string;

  @ApiProperty({ example: 'Men', enum: Target })
  @IsEnum(Target)
  @IsNotEmpty()
  target!: Target;

  @ApiProperty({ example: 'SAVE20', required: false })
  @IsString()
  @IsOptional()
  promoCode?: string;

  // ✅ NEW: Promo code discount configuration
  @ApiProperty({ 
    example: 'percentage', 
    enum: ['percentage', 'fixed'],
    description: 'Discount type for promo code',
    required: false 
  })
  @IsString()
  @IsOptional()
  @IsEnum(['percentage', 'fixed'])
  promoDiscountType?: string;

  @ApiProperty({ 
    example: 10, 
    description: 'Discount value (percentage or fixed amount)',
    required: false 
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
  promoDiscountValue?: number;

  @ApiProperty({ 
    example: 500, 
    description: 'Minimum order amount to use promo code',
    required: false 
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
  promoMinOrderAmount?: number;

  @ApiProperty({ 
    example: 200, 
    description: 'Maximum discount amount (for percentage discounts)',
    required: false 
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
  promoMaxDiscount?: number;

  @ApiProperty({ 
    example: 100, 
    description: 'Usage limit for promo code',
    required: false 
  })
  @IsNumber()
  @IsOptional()
  @Min(1)
  promoUsageLimit?: number;

  @ApiProperty({ 
    example: 1, 
    description: 'Usage limit per user',
    required: false 
  })
  @IsNumber()
  @IsOptional()
  @Min(1)
  promoUsagePerUser?: number;

  @ApiProperty({ example: '2025-10-15' })
  @IsDateString()
  @IsNotEmpty()
  startDate!: string;

  @ApiProperty({ example: '2025-11-05' })
  @IsDateString()
  @IsNotEmpty()
  endDate!: string;

  @ApiProperty({ example: 'Special promotional offer description' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 'https://example.com/image.jpg' })
  @IsString()
  @IsNotEmpty()
  imageUrl!: string;

  @ApiProperty({ example: 'active', default: 'inactive' })
  @IsString()
  @IsOptional()
  status?: string;
}