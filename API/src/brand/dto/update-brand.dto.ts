import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class UpdateBrandDto {
  @ApiProperty({
    example: 'saree Updated',
    description: 'Brand name',
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    example: 'Updated description',
    description: 'Brand description',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;
}