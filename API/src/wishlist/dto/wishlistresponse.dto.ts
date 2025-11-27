import { ApiProperty } from '@nestjs/swagger';

class ProductResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174020' })
  id!: string;

  @ApiProperty({ example: 'Cotton T-Shirt' })
  name!: string;

  @ApiProperty({ example: 'Premium quality cotton t-shirt' })
  description?: string;
}

class SizeResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174030' })
  id!: string;

  @ApiProperty({ example: 'M' })
  name!: string;
}

class ColorResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174040' })
  id!: string;

  @ApiProperty({ example: 'Blue' })
  name!: string;

  @ApiProperty({ example: '#0000FF' })
  hexCode?: string;
}

class ProductVariantResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174010' })
  id!: string;

  @ApiProperty({ example: 1999.99 })
  price!: number;

  @ApiProperty({ example: 50 })
  stock!: number;

  @ApiProperty({ type: ProductResponse })
  product!: ProductResponse;

  @ApiProperty({ type: SizeResponse })
  size?: SizeResponse;

  @ApiProperty({ type: ColorResponse })
  color?: ColorResponse;
}

class WishlistItemResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174060' })
  id!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174006' })
  wishlistId!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174010' })
  productVariantId!: string;

  @ApiProperty({ example: '2025-10-15T10:35:00.000Z' })
  createdAt!: Date;

  @ApiProperty({ type: ProductVariantResponse })
  productVariant!: ProductVariantResponse;
}

class UserResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  id!: string;

  @ApiProperty({ example: 'John' })
  firstName!: string;

  @ApiProperty({ example: 'Doe' })
  lastName!: string;

  @ApiProperty({ example: 'john@example.com' })
  emailId!: string;
}

export class WishlistEntity {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174006' })
  id!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  userId!: string;

  @ApiProperty({ example: '2025-10-15T10:30:00.000Z' })
  createdAt!: Date;

  @ApiProperty({ example: '2025-10-15T10:30:00.000Z' })
  updatedAt!: Date;

  @ApiProperty({ type: UserResponse })
  user?: UserResponse;

  @ApiProperty({ type: [WishlistItemResponse] })
  items!: WishlistItemResponse[];
}

export class WishlistItemEntity {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174060' })
  id!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174006' })
  wishlistId!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174010' })
  productVariantId!: string;

  @ApiProperty({ example: '2025-10-15T10:35:00.000Z' })
  createdAt!: Date;

  @ApiProperty({ type: ProductVariantResponse })
  productVariant!: ProductVariantResponse;
}
