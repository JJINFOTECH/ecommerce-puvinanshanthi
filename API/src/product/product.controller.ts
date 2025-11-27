import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpStatus,
  HttpCode,
  UseInterceptors,
  UploadedFiles,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes } from '@nestjs/swagger';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@ApiTags('Products')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new product with variants' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FilesInterceptor('images', 10, {
      storage: diskStorage({
        destination: './uploads/products',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `product-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/^image\/(jpeg|png|jpg|webp)$/)) {
          return cb(new BadRequestException('Only image files (jpeg, png, jpg, webp) are allowed!'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  @ApiResponse({
    status: 201,
    description: 'Product created successfully with variants',
  })
  async create(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() createProductDto: CreateProductDto,
  ) {
    console.log('=== CREATE PRODUCT DEBUG ===');
    console.log('Files received:', files?.length || 0);
    console.log('Body received:', createProductDto);

    // Handle uploaded images
    if (files && files.length > 0) {
      createProductDto.imageUrls = files.map(file => `/uploads/products/${file.filename}`);
      if (!createProductDto.thumbnail) {
        createProductDto.thumbnail = `/uploads/products/${files[0].filename}`;
      }
      console.log('Images processed:', createProductDto.imageUrls);
    }

    // Parse variants if sent as JSON string
    if (typeof createProductDto.variants === 'string') {
      try {
        createProductDto.variants = JSON.parse(createProductDto.variants as any);
      } catch (error) {
        throw new BadRequestException('Invalid variants format');
      }
    }

    // Parse tags if sent as JSON string
    if (typeof createProductDto.tags === 'string') {
      try {
        createProductDto.tags = JSON.parse(createProductDto.tags as any);
      } catch (error) {
        createProductDto.tags = [];
      }
    }

    return this.productService.create(createProductDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all products with optional filters' })
  findAll(
    @Query('subcategoryId') subcategoryId?: string,
    @Query('brandId') brandId?: string,
  ) {
    return this.productService.findAll(subcategoryId, brandId);
  }

  @Get('search')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Search products by name, description, brand, tags, or material' })
  search(@Query('q') query: string) {
    return this.productService.search(query);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get a single product by ID with all details' })
  findOne(@Param('id') id: string) {
    return this.productService.findOne(id);
  }

  @Get('category/:subcategoryId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all products in a subcategory' })
  findBySubcategory(@Param('subcategoryId') subcategoryId: string) {
    return this.productService.findBySubcategory(subcategoryId);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update a product' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FilesInterceptor('images', 10, {
      storage: diskStorage({
        destination: './uploads/products',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, `product-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/^image\/(jpeg|png|jpg|webp)$/)) {
          return cb(new BadRequestException('Only image files are allowed!'), false);
        }
        cb(null, true);
      },
    }),
  )
  async update(
    @Param('id') id: string,
    @UploadedFiles() files: Express.Multer.File[],
    @Body() updateProductDto: UpdateProductDto,
  ) {
    console.log('=== UPDATE PRODUCT DEBUG ===');
    console.log('Files received:', files?.length || 0);

    // Only update images if new files were uploaded
    if (files && files.length > 0) {
      updateProductDto.imageUrls = files.map(file => `/uploads/products/${file.filename}`);
      if (!updateProductDto.thumbnail) {
        updateProductDto.thumbnail = `/uploads/products/${files[0].filename}`;
      }
    }

    // Parse variants if sent as JSON string
    if (typeof updateProductDto.variants === 'string') {
      try {
        updateProductDto.variants = JSON.parse(updateProductDto.variants as any);
      } catch (error) {
        throw new BadRequestException('Invalid variants format');
      }
    }

    // Parse tags if sent as JSON string
    if (typeof updateProductDto.tags === 'string') {
      try {
        updateProductDto.tags = JSON.parse(updateProductDto.tags as any);
      } catch (error) {
        updateProductDto.tags = [];
      }
    }

    return this.productService.update(id, updateProductDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a product' })
  remove(@Param('id') id: string) {
    return this.productService.remove(id);
  }
}