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
import { ColorService } from './color.service';
import { CreateColorDto } from './dto/create-color.dto';
import { ColorResponseDto } from './dto/colorresponse.dto';
import { UpdateColorDto } from './dto/update-color.dto';


@ApiTags('Colors')
@Controller('colors')
export class ColorController {
  constructor(private readonly colorService: ColorService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new color' })
  @ApiBody({
    type: CreateColorDto,
    examples: {
      example1: {
        value: {
          name: 'Red',
          hexCode: '#FF0000',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Color created successfully',
    type: ColorResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Red',
      hexCode: '#FF0000',
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Color name already exists',
    example: {
      statusCode: 400,
      message: 'Color name already exists',
      error: 'Bad Request',
    },
  })
  create(@Body() createColorDto: CreateColorDto) {
    return this.colorService.create(createColorDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all colors' })
  @ApiResponse({
    status: 200,
    description: 'List of all colors',
    type: [ColorResponseDto],
    example: [
      {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'Red',
        hexCode: '#FF0000',
      },
      {
        id: '123e4567-e89b-12d3-a456-426614174001',
        name: 'Blue',
        hexCode: '#0000FF',
      },
    ],
  })
  findAll() {
    return this.colorService.findAll();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get a single color by ID' })
  @ApiResponse({
    status: 200,
    description: 'Color found',
    type: ColorResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Red',
      hexCode: '#FF0000',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Color not found',
    example: {
      statusCode: 404,
      message: 'Color with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  findOne(@Param('id') id: string) {
    return this.colorService.findOne(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update a color' })
  @ApiBody({
    type: UpdateColorDto,
    examples: {
      example1: {
        value: {
          name: 'Dark Red',
          hexCode: '#8B0000',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Color updated successfully',
    type: ColorResponseDto,
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Dark Red',
      hexCode: '#8B0000',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Color not found',
    example: {
      statusCode: 404,
      message: 'Color with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  update(@Param('id') id: string, @Body() updateColorDto: UpdateColorDto) {
    return this.colorService.update(id, updateColorDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a color' })
  @ApiResponse({
    status: 200,
    description: 'Color deleted successfully',
    example: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Red',
      hexCode: '#FF0000',
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Color not found',
    example: {
      statusCode: 404,
      message: 'Color with ID 123e4567-e89b-12d3-a456-426614174000 not found',
      error: 'Not Found',
    },
  })
  remove(@Param('id') id: string) {
    return this.colorService.remove(id);
  }
}