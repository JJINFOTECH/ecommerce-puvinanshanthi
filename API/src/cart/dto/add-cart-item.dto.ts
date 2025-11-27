import { IsString, IsNumber, Min } from 'class-validator';

export class AddCartItemDto {
  @IsString()
  productId!: string;

  @IsString()
  productVariantId!: string;

  @IsNumber()
  @Min(1)
  quantity!: number;
}
