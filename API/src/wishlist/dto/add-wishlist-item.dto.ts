import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNotEmpty } from 'class-validator';

export class AddWishlistItemDto {
  @ApiProperty({
    description: 'Product Variant ID',
    example: '123e4567-e89b-12d3-a456-426614174010',
  })
  @IsUUID()
  @IsNotEmpty()
  productVariantId!: string;
}