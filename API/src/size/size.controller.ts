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
import { SizeService } from './size.service';
import { CreateSizeDto } from './dto/create-size.dto';
import { SizeResponseDto } from './dto/sizeresponse.dto';
import { UpdateSizeDto } from './dto/update-size-dto';


@ApiTags('Sizes')
@Controller('sizes')
export class SizeController {
  constructor(private readonly sizeService: SizeService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new size' })
  @ApiBody({
    type: CreateSizeDto,
    examples: {
      example1: {
        value: {
          name: 'M',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Size created successfully',
    type: SizeResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'M',
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Size name already exists',
    example: {
      statusCode: 400,
      message: 'Size name already exists',
      error: 'Bad Request',
    },
  })
  create(@Body() createSizeDto: CreateSizeDto) {
    return this.sizeService.create(createSizeDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all sizes' })
  @ApiResponse({
    status: 200,
    description: 'List of all sizes',
    type: [SizeResponseDto],
    example: [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'S',
      },
      {
        id: '123e4567-e89b-12d3-a456-426614174001',
        name: 'M',
      },
      {
        id: '123e4567-e89b-12d3-a456-426614174002',
        name: 'L',
      },
    ],
  })
  findAll() {
    return this.sizeService.findAll();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get a single size by ID' })
  @ApiResponse({
    status: 200,
    description: 'Size found',
    type: SizeResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'M',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Size not found',
    example: {
      statusCode: 404,
      message: 'Size with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  findOne(@Param('id') id: string) {
    return this.sizeService.findOne(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update a size' })
  @ApiBody({
    type: UpdateSizeDto,
    examples: {
      example1: {
        value: {
          name: 'XL',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Size updated successfully',
    type: SizeResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'XL',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Size not found',
    example: {
      statusCode: 404,
      message: 'Size with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  update(@Param('id') id: string, @Body() updateSizeDto: UpdateSizeDto) {
    return this.sizeService.update(id, updateSizeDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a size' })
  @ApiResponse({
    status: 200,
    description: 'Size deleted successfully',
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'M',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Size not found',
    example: {
      statusCode: 404,
      message: 'Size with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  remove(@Param('id') id: string) {
    return this.sizeService.remove(id);
  }
}