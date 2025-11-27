import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNotEmpty, IsString, IsNumber, Min, IsIn } from 'class-validator';

export class CreatePaymentDto {
  @ApiProperty({
    description: 'Order ID',
    example: '123e4567-e89b-12d3-a456-426614174007',
  })
  @IsUUID()
  @IsNotEmpty()
  orderId!: string;

  @ApiProperty({
    description: 'Payment method',
    enum: ['credit_card', 'debit_card', 'upi', 'net_banking', 'wallet', 'cod'],
    example: 'credit_card',
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(['credit_card', 'debit_card', 'upi', 'net_banking', 'wallet', 'cod'])
  method!: string;

  @ApiProperty({
    description: 'Payment amount (must match order total)',
    example: 6999.97,
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  amount!: number;
}
