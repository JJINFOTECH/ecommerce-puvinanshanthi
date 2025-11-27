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
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

import { ReviewService } from './review.service';
import { ReviewEntity } from './dto/reviewresponse.dto';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@ApiTags('Reviews')
@Controller('reviews')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new review' })
  @ApiResponse({ status: HttpStatus.CREATED, type: ReviewEntity })
  create(@Body() createReviewDto: CreateReviewDto) {
    return this.reviewService.create(createReviewDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all reviews or filter by product/user' })
  @ApiQuery({
    name: 'productId',
    required: false,
    example: '123e4567-e89b-12d3-a456-426614174020',
  })
  @ApiQuery({
    name: 'userId',
    required: false,
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [ReviewEntity] })
  findAll(
    @Query('productId') productId?: string,
    @Query('userId') userId?: string,
  ) {
    if (productId) return this.reviewService.findByProductId(productId);
    if (userId) return this.reviewService.findByUserId(userId);
    return this.reviewService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get single review by ID' })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: HttpStatus.OK, type: ReviewEntity })
  findOne(@Param('id') id: string) {
    return this.reviewService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update review' })
  @ApiParam({ name: 'id' })
  update(@Param('id') id: string, @Body() updateReviewDto: UpdateReviewDto) {
    return this.reviewService.update(id, updateReviewDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete review' })
  @ApiParam({ name: 'id' })
  remove(@Param('id') id: string) {
    return this.reviewService.remove(id);
  }
}
