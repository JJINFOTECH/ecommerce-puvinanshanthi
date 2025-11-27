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
import { BrandService } from './brand.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { BrandResponseDto } from './dto/brandresponse.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';


@ApiTags('Brands')
@Controller('brands')
export class BrandController {
  constructor(private readonly brandService: BrandService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new brand' })
  @ApiBody({
    type: CreateBrandDto,
    examples: {
      example1: {
        value: {
          name: 'Sareee',
          description: 'Kanchipuram',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Brand created successfully',
    type: BrandResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Nike',
      description: 'Sports apparel brand',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Brand name already exists',
    example: {
      statusCode: 400,
      message: 'Brand name already exists',
      error: 'Bad Request',
    },
  })
  create(@Body() createBrandDto: CreateBrandDto) {
    return this.brandService.create(createBrandDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all brands' })
  @ApiResponse({
    status: 200,
    description: 'List of all brands',
    type: [BrandResponseDto],
    example: [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'Nike',
        description: 'Sports apparel brand',
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-15T10:30:00Z',
        products: [],
      },
      {
        id: '123e4567-e89b-12d3-a456-426614174001',
        name: 'Adidas',
        description: 'Sports equipment brand',
        createdAt: '2024-01-15T10:35:00Z',
        updatedAt: '2024-01-15T10:35:00Z',
        products: [],
      },
    ],
  })
  findAll() {
    return this.brandService.findAll();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get a single brand by ID' })
  @ApiResponse({
    status: 200,
    description: 'Brand found',
    type: BrandResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Nike',
      description: 'Sports apparel brand',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
      products: [],
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Brand not found',
    example: {
      statusCode: 404,
      message: 'Brand with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  findOne(@Param('id') id: string) {
    return this.brandService.findOne(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update a brand' })
  @ApiBody({
    type: UpdateBrandDto,
    examples: {
      example1: {
        value: {
          name: 'Nike Updated',
          description: 'Updated description',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Brand updated successfully',
    type: BrandResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Nike Updated',
      description: 'Updated description',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:45:00Z',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Brand not found',
    example: {
      statusCode: 404,
      message: 'Brand with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  update(@Param('id') id: string, @Body() updateBrandDto: UpdateBrandDto) {
    return this.brandService.update(id, updateBrandDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a brand' })
  @ApiResponse({
    status: 200,
    description: 'Brand deleted successfully',
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Nike',
      description: 'Sports apparel brand',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Brand not found',
    example: {
      statusCode: 404,
      message: 'Brand with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  remove(@Param('id') id: string) {
    return this.brandService.remove(id);
  }
}
