import {
  IsString,
  IsOptional,
  IsArray,
  IsNumber,
  IsInt,
  Min,
  IsBoolean,
  ValidateNested,
  IsUUID,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PartialType } from '@nestjs/mapped-types';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateProductDto, CreateProductVariantDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {
  @ApiPropertyOptional({
    description: 'Product name',
    example: 'Silk Saree Updated',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    description: 'Product description',
    example: 'Updated product details and quality info',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Brand ID (optional)',
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  @IsOptional()
  @IsString()
  brandId?: string;

  @ApiPropertyOptional({
    description: 'Subcategory ID (optional)',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsOptional()
  @IsString()
  subcategoryId?: string;

  @ApiPropertyOptional({
    description: 'Category ID (optional)',
    example: '86695ad1-d274-4ef1-b08a-fadae629e9cc',
  })
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @ApiPropertyOptional({
    description: 'Stock Keeping Unit',
    example: 'SAREE-SILK-001-UPDATED',
  })
  @IsOptional()
  @IsString()
  sku?: string;

  @ApiPropertyOptional({
    description: 'Base price of the product',
    example: 2199.99,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  basePrice?: number;

  @ApiPropertyOptional({
    description: 'Total stock',
    example: 150,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;

  @ApiPropertyOptional({
    description: 'Gender category (Men/Women/Unisex)',
    example: 'Women',
  })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiPropertyOptional({
    type: [String],
    description: 'Array of product image URLs',
    example: ['https://example.com/new-image1.jpg'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  imageUrls?: string[];

  @ApiPropertyOptional({
    description: 'Thumbnail image URL',
    example: 'https://example.com/new-thumbnail.jpg',
  })
  @IsOptional()
  @IsString()
  thumbnail?: string;

  @ApiPropertyOptional({
    description: 'CGST percentage',
    example: 2.5,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  cgst?: number;

  @ApiPropertyOptional({
    description: 'SGST percentage',
    example: 2.5,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  sgst?: number;

  @ApiPropertyOptional({
    description: 'IGST percentage',
    example: 5,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  igst?: number;

  @ApiPropertyOptional({
    description: 'HSN Code',
    example: '54074100',
  })
  @IsOptional()
  @IsString()
  hsnCode?: string;

  @ApiPropertyOptional({
    description: 'Product weight in kg',
    example: 0.6,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  weight?: number;

  @ApiPropertyOptional({
    description: 'Product dimensions',
    example: '5.8m x 1.2m',
  })
  @IsOptional()
  @IsString()
  dimensions?: string;

  @ApiPropertyOptional({
    description: 'Material composition',
    example: 'Pure Silk with Gold Zari',
  })
  @IsOptional()
  @IsString()
  material?: string;

  @ApiPropertyOptional({
    description: 'Care instructions',
    example: 'Dry clean recommended',
  })
  @IsOptional()
  @IsString()
  careInstructions?: string;

  @ApiPropertyOptional({
    description: 'Return policy details',
    example: '10 days return policy',
  })
  @IsOptional()
  @IsString()
  returnPolicy?: string;

  @ApiPropertyOptional({
    description: 'Warranty information',
    example: '2 years warranty',
  })
  @IsOptional()
  @IsString()
  warranty?: string;

  @ApiPropertyOptional({
    description: 'Whether product is featured',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @ApiPropertyOptional({
    description: 'Whether product is active',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({
    type: [String],
    description: 'Product tags',
    example: ['silk', 'traditional', 'bridal', 'premium'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({
    type: [CreateProductVariantDto],
    description: 'Array of product variants',
    example: [
      {
        variantType: 'color-size',
        colorId: '00261011-4a70-4337-bac9-a787941acae3',
        sizeId: 'f6468651-92aa-45a1-8ad5-1db7db17eabc',
        sku: 'AREE-SILK-M-RED',
        price: 1000,
        stock: 5,
      },
    ],
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateProductVariantDto)
  variants?: CreateProductVariantDto[];
}
