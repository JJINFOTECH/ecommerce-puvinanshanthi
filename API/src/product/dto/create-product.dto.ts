import { IsString, IsOptional, IsNotEmpty, IsArray, ValidateNested, IsNumber, IsInt, Min, IsBoolean, IsUUID } from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductVariantDto {
  @ApiProperty({
    example: 'color-size',
    description: 'Variant type (color, size, color-size, custom)',
  })
  @IsString()
  @IsNotEmpty()
  variantType!: string;

  @ApiPropertyOptional({
    example: '123e4567-e89b-12d3-a456-426614174003',
    description: 'Size ID - Optional',
  })
  @IsOptional()
  @IsString()
  sizeId?: string;

  @ApiPropertyOptional({
    example: '123e4567-e89b-12d3-a456-426614174004',
    description: 'Color ID - Optional',
  })
  @IsOptional()
  @IsString()
  colorId?: string;

  @ApiPropertyOptional({
    example: 'SAREE-SILK-M-RED',
    description: 'Stock Keeping Unit - Must be unique',
  })
  @IsOptional()
  @IsString()
  sku?: string;

  @ApiPropertyOptional({
    example: '5.5',
    description: 'Length in meters/units',
  })
  @IsOptional()
  @IsString()
  length?: string;

  @ApiPropertyOptional({
    example: '1.2',
    description: 'Width in meters/units',
  })
  @IsOptional()
  @IsString()
  width?: string;

  @ApiPropertyOptional({
    example: '0.1',
    description: 'Height in meters/units',
  })
  @IsOptional()
  @IsString()
  height?: string;

  @ApiPropertyOptional({
    example: 10,
    description: 'Discount percentage',
    default: 0,
  })
  @IsOptional()
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  @Min(0)
  discount?: number;

  @ApiProperty({
    example: 1999.99,
    description: 'Price of the product variant',
    minimum: 0,
  })
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  @Min(0)
  price!: number;

  @ApiPropertyOptional({
    example: 50,
    description: 'Stock quantity',
    default: 0,
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(0)
  stock?: number;

  @ApiPropertyOptional({
    example: 'https://example.com/image.jpg',
    description: 'Variant-specific image URL',
  })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether variant is active',
    default: true,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  isActive?: boolean;
}

export class CreateProductDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'Subcategory ID',
  })
  @IsString()
  @IsNotEmpty()
  subcategoryId!: string;

  @ApiPropertyOptional({
    example: '123e4567-e89b-12d3-a456-426614174001',
    description: 'Brand ID - Optional',
  })
  @IsOptional()
  @IsString()
  brandId?: string;

  @ApiProperty({
    example: 'Silk Sarees',
    description: 'Product name',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({
    example: 'Premium silk sarees with traditional designs',
    description: 'Product description',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example: 'SAREE-SILK-001',
    description: 'Stock Keeping Unit - Must be unique',
  })
  @IsOptional()
  @IsString()
  sku?: string;

  @ApiProperty({
    example: 1999.99,
    description: 'Base price of the product',
    minimum: 0,
  })
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  @Min(0)
  basePrice?: number;

  @ApiPropertyOptional({
    example: 100,
    description: 'Total stock',
    default: 0,
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(0)
  stock?: number;

  @ApiPropertyOptional({
    example: 'Women',
    description: 'Gender category (Men/Women/Unisex)',
  })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiPropertyOptional({
    type: 'array',
    items: { type: 'string', format: 'binary' },
    description: 'Product images (upload files)',
  })
  @IsOptional()
  imageUrls?: string[];

  @ApiPropertyOptional({
    description: 'Thumbnail image path (auto-set from first image)',
  })
  @IsOptional()
  @IsString()
  thumbnail?: string;

  @ApiPropertyOptional({
    example: 2.5,
    description: 'CGST percentage',
  })
  @IsOptional()
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  @Min(0)
  cgst?: number;

  @ApiPropertyOptional({
    example: 2.5,
    description: 'SGST percentage',
  })
  @IsOptional()
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  @Min(0)
  sgst?: number;

  @ApiPropertyOptional({
    example: 5,
    description: 'IGST percentage',
  })
  @IsOptional()
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  @Min(0)
  igst?: number;

  @ApiPropertyOptional({
    example: '54074100',
    description: 'HSN Code for taxation',
  })
  @IsOptional()
  @IsString()
  hsnCode?: string;

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional() 
  categoryId?: string;

  @ApiPropertyOptional({
    example: 0.5,
    description: 'Product weight in kg',
  })
  @IsOptional()
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  @Min(0)
  weight?: number;

  @ApiPropertyOptional({
    example: '5.5m x 1.2m',
    description: 'Product dimensions',
  })
  @IsOptional()
  @IsString()
  dimensions?: string;

  @ApiPropertyOptional({
    example: 'Pure Silk',
    description: 'Material composition',
  })
  @IsOptional()
  @IsString()
  material?: string;

  @ApiPropertyOptional({
    example: 'Dry clean only',
    description: 'Care instructions',
  })
  @IsOptional()
  @IsString()
  careInstructions?: string;

  @ApiPropertyOptional({
    example: '7 days return policy',
    description: 'Return policy details',
  })
  @IsOptional()
  @IsString()
  returnPolicy?: string;

  @ApiPropertyOptional({
    example: '1 year warranty',
    description: 'Warranty information',
  })
  @IsOptional()
  @IsString()
  warranty?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether product is featured',
    default: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  isFeatured?: boolean;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether product is active',
    default: true,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({
    type: 'string',
    example: '["silk", "traditional", "wedding"]',
    description: 'Product tags for search (as JSON string)',
  })
  @IsOptional()
  tags?: string[] | string;

  @ApiPropertyOptional({
    type: 'string',
    example: '[{"variantType":"color-size","sizeId":"123","colorId":"456","price":1999.99,"stock":50}]',
    description: 'Array of product variants (as JSON string)',
  })
  @IsOptional()
  variants?: CreateProductVariantDto[] | string;
}