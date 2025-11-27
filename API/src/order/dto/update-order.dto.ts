import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsIn, IsOptional, IsDateString } from 'class-validator';

export class UpdateOrderStatusDto {
  @ApiProperty({
    description: 'Order status',
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    example: 'shipped',
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
  status!: string;

  @ApiProperty({
    description: 'Payment status',
    enum: ['pending', 'paid', 'failed', 'refunded'],
    example: 'paid',
    required: false,
  })
  @IsString()
  @IsOptional()
  @IsIn(['pending', 'paid', 'failed', 'refunded'])
  paymentStatus?: string;

  @ApiProperty({
    description: 'Estimated delivery date',
    example: '2025-11-15T10:00:00.000Z',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  estimatedDelivery?: Date;
}

export class CancelOrderDto {
  @ApiProperty({
    description: 'Reason for cancellation',
    example: 'Customer requested cancellation',
  })
  @IsString()
  @IsNotEmpty()
  cancelReason!: string;
}