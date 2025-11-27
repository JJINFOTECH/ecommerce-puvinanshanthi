import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { ProductVariantService } from './productvariant.service';
import { CreateProductVariantDto } from './dto/create-productvariant.dto';
import { UpdateProductVariantDto } from './dto/update-productvariant.dto';
import { ProductVariantResponseDto } from './dto/productvariantresponse.dto';


@ApiTags('Product Variants')
@Controller('product-variants')
export class ProductVariantController {
  constructor(private readonly productVariantService: ProductVariantService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new product variant' })
  @ApiBody({
    type: CreateProductVariantDto,
    examples: {
      example1: {
        value: {
          productId: '123e4567-e89b-12d3-a456-426614174000',
          sizeId: '123e4567-e89b-12d3-a456-426614174001',
          colorId: '123e4567-e89b-12d3-a456-426614174002',
          sku: 'SKU-12345',
          price: 99.99,
          stock: 50,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Product variant created successfully',
    type: ProductVariantResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      productId: '123e4567-e89b-12d3-a456-426614174000',
      sizeId: '123e4567-e89b-12d3-a456-426614174001',
      colorId: '123e4567-e89b-12d3-a456-426614174002',
      sku: 'SKU-12345',
      price: 99.99,
      stock: 50,
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Product variant SKU already exists',
    example: {
      statusCode: 400,
      message: 'Product variant SKU already exists',
      error: 'Bad Request',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Product, Size, or Color not found',
    example: {
      statusCode: 404,
      message: 'Product, Size, or Color not found',
      error: 'Not Found',
    },
  })
  create(@Body() createProductVariantDto: CreateProductVariantDto) {
    return this.productVariantService.create(createProductVariantDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all product variants' })
  @ApiResponse({
    status: 200,
    description: 'List of all product variants',
    type: [ProductVariantResponseDto],
    example: [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        productId: '123e4567-e89b-12d3-a456-426614174000',
        sizeId: '123e4567-e89b-12d3-a456-426614174001',
        colorId: '123e4567-e89b-12d3-a456-426614174002',
        sku: 'SKU-12345',
        price: 99.99,
        stock: 50,
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T10:30:00Z',
      },
    ],
  })
  findAll() {
    return this.productVariantService.findAll();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get a single product variant by ID' })
  @ApiResponse({
    status: 200,
    description: 'Product variant found',
    type: ProductVariantResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      productId: '123e4567-e89b-12d3-a456-426614174000',
      sizeId: '123e4567-e89b-12d3-a456-426614174001',
      colorId: '123e4567-e89b-12d3-a456-426614174002',
      sku: 'SKU-12345',
      price: 99.99,
      stock: 50,
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Product variant not found',
    example: {
      statusCode: 404,
      message: 'Product Variant with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  findOne(@Param('id') id: string) {
    return this.productVariantService.findOne(id);
  }

  @Get('product/:productId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all variants for a specific product' })
  @ApiResponse({
    status: 200,
    description: 'List of variants for the product',
    type: [ProductVariantResponseDto],
  })
  findByProduct(@Param('productId') productId: string) {
    return this.productVariantService.findByProduct(productId);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update a product variant' })
  @ApiBody({
    type: UpdateProductVariantDto,
    examples: {
      example1: {
        value: {
          price: 89.99,
          stock: 40,
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Product variant updated successfully',
    type: ProductVariantResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      productId: '123e4567-e89b-12d3-a456-426614174000',
      sizeId: '123e4567-e89b-12d3-a456-426614174001',
      colorId: '123e4567-e89b-12d3-a456-426614174002',
      sku: 'SKU-12345',
      price: 89.99,
      stock: 40,
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:45:00Z',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Product variant not found',
    example: {
      statusCode: 404,
      message: 'Product Variant with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  update(
    @Param('id') id: string,
    @Body() updateProductVariantDto: UpdateProductVariantDto,
  ) {
    return this.productVariantService.update(id, updateProductVariantDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a product variant' })
  @ApiResponse({
    status: 200,
    description: 'Product variant deleted successfully',
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      productId: '123e4567-e89b-12d3-a456-426614174000',
      sizeId: '123e4567-e89b-12d3-a456-426614174001',
      colorId: '123e4567-e89b-12d3-a456-426614174002',
      sku: 'SKU-12345',
      price: 99.99,
      stock: 50,
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Product variant not found',
    example: {
      statusCode: 404,
      message: 'Product Variant with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  remove(@Param('id') id: string) {
    return this.productVariantService.remove(id);
  }
}
