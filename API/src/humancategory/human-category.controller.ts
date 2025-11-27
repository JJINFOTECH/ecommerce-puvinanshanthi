import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam } from '@nestjs/swagger';
import { HumanCategoryService } from './human-category.service';
import { CreateHumanCategoryDto } from './dto/create-humancategory.dto';
import { UpdateHumanCategoryDto } from './dto/update-humancategory.dto';

@ApiTags('Human Categories')
@Controller('human-categories')
export class HumanCategoryController {
  constructor(private readonly humanCategoryService: HumanCategoryService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new human category' })
  @ApiBody({
    type: CreateHumanCategoryDto,
    examples: {
      men: {
        summary: 'Men Category',
        value: {
          name: 'Men',
          description: 'All products for men',
          imageUrl: 'https://example.com/images/men.jpg',
          isActive: true,
        },
      },
      women: {
        summary: 'Women Category',
        value: {
          name: 'Women',
          description: 'All products for women',
          imageUrl: 'https://example.com/images/women.jpg',
          isActive: true,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Human category created successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'clxxx123456789' },
        name: { type: 'string', example: 'Men' },
        description: { type: 'string', example: 'All products for men', nullable: true },
        imageUrl: { type: 'string', example: 'https://example.com/images/men.jpg', nullable: true },
        isActive: { type: 'boolean', example: true },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad Request - Human category name already exists' })
  create(@Body() createHumanCategoryDto: CreateHumanCategoryDto) {
    return this.humanCategoryService.create(createHumanCategoryDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all human categories with nested categories, subcategories, and products' })
  @ApiResponse({
    status: 200,
    description: 'List of all human categories',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', example: 'clxxx123456789' },
          name: { type: 'string', example: 'Men' },
          description: { type: 'string', example: 'All products for men', nullable: true },
          imageUrl: { type: 'string', example: 'https://example.com/images/men.jpg', nullable: true },
          isActive: { type: 'boolean', example: true },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
          categories: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                name: { type: 'string' },
                subcategories: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      name: { type: 'string' },
                      products: { type: 'array' },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  })
  findAll() {
    return this.humanCategoryService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a human category by ID' })
  @ApiParam({ name: 'id', description: 'Human category ID', example: 'clxxx123456789' })
  @ApiResponse({
    status: 200,
    description: 'Human category details',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'clxxx123456789' },
        name: { type: 'string', example: 'Men' },
        description: { type: 'string', example: 'All products for men', nullable: true },
        imageUrl: { type: 'string', nullable: true },
        isActive: { type: 'boolean', example: true },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
        categories: { type: 'array' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Human category not found' })
  findOne(@Param('id') id: string) {
    return this.humanCategoryService.findOne(id);
  }

  @Get('name/:name')
  @ApiOperation({ summary: 'Get a human category by name' })
  @ApiParam({ name: 'name', description: 'Human category name', example: 'Men' })
  @ApiResponse({
    status: 200,
    description: 'Human category details',
  })
  @ApiResponse({ status: 404, description: 'Human category not found' })
  findByName(@Param('name') name: string) {
    return this.humanCategoryService.findByName(name);
  }

  @Get(':id/categories')
  @ApiOperation({ summary: 'Get all categories under a human category' })
  @ApiParam({ name: 'id', description: 'Human category ID', example: 'clxxx123456789' })
  @ApiResponse({
    status: 200,
    description: 'List of categories under the human category',
  })
  @ApiResponse({ status: 404, description: 'Human category not found' })
  getCategoriesByHumanCategory(@Param('id') id: string) {
    return this.humanCategoryService.getCategoriesByHumanCategory(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a human category' })
  @ApiParam({ name: 'id', description: 'Human category ID', example: 'clxxx123456789' })
  @ApiBody({
    type: UpdateHumanCategoryDto,
    examples: {
      example: {
        summary: 'Update Example',
        value: {
          name: 'Women',
          description: 'Updated description for women',
          imageUrl: 'https://example.com/images/women-updated.jpg',
          isActive: true,
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Human category updated successfully',
  })
  @ApiResponse({ status: 404, description: 'Human category not found' })
  update(
    @Param('id') id: string,
    @Body() updateHumanCategoryDto: UpdateHumanCategoryDto,
  ) {
    return this.humanCategoryService.update(id, updateHumanCategoryDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a human category' })
  @ApiParam({ name: 'id', description: 'Human category ID', example: 'clxxx123456789' })
  @ApiResponse({
    status: 200,
    description: 'Human category deleted successfully',
  })
  @ApiResponse({ status: 404, description: 'Human category not found' })
  @ApiResponse({ status: 400, description: 'Cannot delete human category with associated categories' })
  remove(@Param('id') id: string) {
    return this.humanCategoryService.remove(id);
  }
}