import { ApiProperty } from '@nestjs/swagger';

class UserResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  id!: string;

  @ApiProperty({ example: 'John' })
  firstName!: string;

  @ApiProperty({ example: 'Doe' })
  lastName!: string;
}

class ProductResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174020' })
  id!: string;

  @ApiProperty({ example: 'Cotton T-Shirt' })
  name!: string;
}

export class ReviewEntity {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174009' })
  id!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  userId!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174020' })
  productId!: string;

  @ApiProperty({ example: 5, minimum: 1, maximum: 5 })
  rating!: number;

  @ApiProperty({ example: 'Excellent product! Highly recommended.' })
  comment?: string;

  @ApiProperty({ example: '2025-10-15T10:30:00.000Z' })
  createdAt!: Date;

  @ApiProperty({ example: '2025-10-15T10:30:00.000Z' })
  updatedAt!: Date;

  @ApiProperty({ type: UserResponse })
  user!: UserResponse;

  @ApiProperty({ type: ProductResponse })
  product!: ProductResponse;
}

export class RatingStatsEntity {
  @ApiProperty({ 
    example: 4.35,
    description: 'Average rating of the product',
  })
  averageRating!: number;

  @ApiProperty({ 
    example: 23,
    description: 'Total number of reviews',
  })
  totalReviews!: number;

  @ApiProperty({ 
    example: {
      '1': 1,
      '2': 2,
      '3': 3,
      '4': 7,
      '5': 10,
    },
    description: 'Distribution of ratings (1-5 stars)',
  })
  ratingDistribution!: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}
