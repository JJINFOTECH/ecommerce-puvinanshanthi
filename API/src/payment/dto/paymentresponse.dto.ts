import { ApiProperty } from '@nestjs/swagger';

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

class AddressResponse {
  @ApiProperty({ example: '123 Main Street' })
  address1!: string;

  @ApiProperty({ example: 'Apt 4B' })
  address2?: string;

  @ApiProperty({ example: 'Chennai' })
  city!: string;

  @ApiProperty({ example: 'Tamil Nadu' })
  state!: string;

  @ApiProperty({ example: 'India' })
  country!: string;

  @ApiProperty({ example: '600001' })
  zipCode!: string;
}

class ProductResponse {
  @ApiProperty({ example: 'Cotton T-Shirt' })
  name!: string;
}

class SizeResponse {
  @ApiProperty({ example: 'M' })
  name!: string;
}

class ColorResponse {
  @ApiProperty({ example: 'Blue' })
  name!: string;
}

class ProductVariantResponse {
  @ApiProperty({ type: ProductResponse })
  product!: ProductResponse;

  @ApiProperty({ type: SizeResponse })
  size?: SizeResponse;

  @ApiProperty({ type: ColorResponse })
  color?: ColorResponse;
}

class OrderItemResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174070' })
  id!: string;

  @ApiProperty({ example: 2 })
  quantity!: number;

  @ApiProperty({ example: 1999.99 })
  price!: number;

  @ApiProperty({ type: ProductVariantResponse })
  productVariant!: ProductVariantResponse;
}

class OrderResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174007' })
  id!: string;

  @ApiProperty({ example: 6999.97 })
  totalAmount!: number;

  @ApiProperty({ example: 'processing' })
  status!: string;

  @ApiProperty({ type: UserResponse })
  user!: UserResponse;

  @ApiProperty({ type: AddressResponse })
  address!: AddressResponse;

  @ApiProperty({ type: [OrderItemResponse] })
  orderItems?: OrderItemResponse[];
}

export class PaymentEntity {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174008' })
  id!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174007' })
  orderId!: string;

  @ApiProperty({ 
    example: 'credit_card',
    enum: ['credit_card', 'debit_card', 'upi', 'net_banking', 'wallet', 'cod'],
  })
  method!: string;

  @ApiProperty({ 
    example: 'pending',
    enum: ['pending', 'completed', 'failed', 'refunded'],
  })
  status!: string;

  @ApiProperty({ example: 6999.97 })
  amount!: number;

  @ApiProperty({ example: '2025-10-15T10:35:00.000Z' })
  createdAt!: Date;

  @ApiProperty({ example: '2025-10-15T10:35:00.000Z' })
  updatedAt!: Date;

  @ApiProperty({ type: OrderResponse })
  order!: OrderResponse;
}
