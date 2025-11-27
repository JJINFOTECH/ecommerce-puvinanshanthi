import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsIn } from 'class-validator';

export class UpdatePaymentStatusDto {
  @ApiProperty({
    description: 'Payment status',
    enum: ['pending', 'completed', 'failed', 'refunded'],
    example: 'completed',
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(['pending', 'completed', 'failed', 'refunded'])
  status!: string;
}