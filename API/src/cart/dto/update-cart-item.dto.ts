import { IsString, IsNumber, Min } from 'class-validator';

export class UpdateCartItemDto {
  @IsString()
  productVariantId!: string;

  @IsNumber()
  @Min(0)
  quantity!: number; 
}
