import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes, ApiBody, ApiParam } from '@nestjs/swagger';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { SubcategoryService } from './subcategory.service';
import { CreateSubcategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubcategoryDto } from './dto/update-subcategory.dto';


@ApiTags('Subcategories')
@Controller('subcategories')
export class SubcategoryController {
  constructor(private readonly subcategoryService: SubcategoryService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new subcategory' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        categoryId: {
          type: 'string',
          description: 'Category ID',
          example: 'clxxx123456789',
        },
        name: {
          type: 'string',
          description: 'Subcategory name',
          example: 'Smartphones',
        },
        description: {
          type: 'string',
          description: 'Subcategory description',
          example: 'Mobile phones and accessories',
          nullable: true,
        },
        image: {
          type: 'string',
          format: 'binary',
          description: 'Subcategory image file (optional)',
        },
      },
      required: ['categoryId', 'name'],
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Subcategory created successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'clxxx987654321' },
        categoryId: { type: 'string', example: 'clxxx123456789' },
        name: { type: 'string', example: 'Smartphones' },
        description: { type: 'string', example: 'Mobile phones and accessories', nullable: true },
        imageUrl: { type: 'string', example: '/uploads/subcategories/subcategory-1234567890-123456789.jpg', nullable: true },
        createdAt: { type: 'string', format: 'date-time', example: '2025-01-15T10:30:00.000Z' },
        updatedAt: { type: 'string', format: 'date-time', example: '2025-01-15T10:30:00.000Z' },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad Request - Subcategory name already exists in this category or category not found' })
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads/subcategories',
        filename: (_req: Express.Request, file: Express.Multer.File, cb: Function) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `subcategory-${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  create(
    @Body() createSubcategoryDto: CreateSubcategoryDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const imageUrl = file ? `${file.filename}` : null;
    return this.subcategoryService.create(createSubcategoryDto, imageUrl);
  }

  @Get()
  @ApiOperation({ summary: 'Get all subcategories' })
  @ApiResponse({
    status: 200,
    description: 'List of all subcategories',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', example: 'clxxx987654321' },
          categoryId: { type: 'string', example: 'clxxx123456789' },
          name: { type: 'string', example: 'Smartphones' },
          description: { type: 'string', example: 'Mobile phones and accessories', nullable: true },
          imageUrl: { type: 'string', example: '/uploads/subcategories/subcategory-1234567890-123456789.jpg', nullable: true },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
          category: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              name: { type: 'string' },
            },
          },
        },
      },
    },
  })
  findAll() {
    return this.subcategoryService.findAll();
  }

  @Get('category/:categoryId')
  @ApiOperation({ summary: 'Get all subcategories by category ID' })
  @ApiParam({ name: 'categoryId', description: 'Category ID' })
  @ApiResponse({
    status: 200,
    description: 'List of subcategories for the specified category',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', example: 'clxxx987654321' },
          categoryId: { type: 'string', example: 'clxxx123456789' },
          name: { type: 'string', example: 'Smartphones' },
          description: { type: 'string', example: 'Mobile phones and accessories', nullable: true },
          imageUrl: { type: 'string', example: '/uploads/subcategories/subcategory-1234567890-123456789.jpg', nullable: true },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  })
  findByCategory(@Param('categoryId') categoryId: string) {
    return this.subcategoryService.findByCategory(categoryId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a subcategory by ID' })
  @ApiParam({ name: 'id', description: 'Subcategory ID' })
  @ApiResponse({
    status: 200,
    description: 'Subcategory details',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'clxxx987654321' },
        categoryId: { type: 'string', example: 'clxxx123456789' },
        name: { type: 'string', example: 'Smartphones' },
        description: { type: 'string', example: 'Mobile phones and accessories', nullable: true },
        imageUrl: { type: 'string', example: '/uploads/subcategories/subcategory-1234567890-123456789.jpg', nullable: true },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
        category: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Subcategory not found' })
  findOne(@Param('id') id: string) {
    return this.subcategoryService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a subcategory' })
  @ApiParam({ name: 'id', description: 'Subcategory ID' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        categoryId: {
          type: 'string',
          description: 'Category ID',
          example: 'clxxx123456789',
        },
        name: {
          type: 'string',
          description: 'Subcategory name',
          example: 'Smartphones',
        },
        description: {
          type: 'string',
          description: 'Subcategory description',
          example: 'Mobile phones and accessories',
          nullable: true,
        },
        image: {
          type: 'string',
          format: 'binary',
          description: 'Subcategory image file (optional)',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Subcategory updated successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'clxxx987654321' },
        categoryId: { type: 'string', example: 'clxxx123456789' },
        name: { type: 'string', example: 'Smartphones' },
        description: { type: 'string', example: 'Mobile phones and accessories', nullable: true },
        imageUrl: { type: 'string', example: '/uploads/subcategories/subcategory-1234567890-123456789.jpg', nullable: true },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Subcategory not found' })
  @ApiResponse({ status: 400, description: 'Bad Request - Subcategory name already exists in this category' })
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads/subcategories',
        filename: (_req: Express.Request, file: Express.Multer.File, cb: Function) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `subcategory-${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  update(
    @Param('id') id: string,
    @Body() updateSubcategoryDto: UpdateSubcategoryDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const imageUrl = file ? `${file.filename}` : undefined;
    return this.subcategoryService.update(id, updateSubcategoryDto, imageUrl);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a subcategory' })
  @ApiParam({ name: 'id', description: 'Subcategory ID' })
  @ApiResponse({
    status: 200,
    description: 'Subcategory deleted successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'clxxx987654321' },
        categoryId: { type: 'string', example: 'clxxx123456789' },
        name: { type: 'string', example: 'Smartphones' },
        description: { type: 'string', example: 'Mobile phones and accessories', nullable: true },
        imageUrl: { type: 'string', example: '/uploads/subcategories/subcategory-1234567890-123456789.jpg', nullable: true },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Subcategory not found' })
  @ApiResponse({ status: 400, description: 'Cannot delete subcategory with products' })
  remove(@Param('id') id: string) {
    return this.subcategoryService.remove(id);
  }
}