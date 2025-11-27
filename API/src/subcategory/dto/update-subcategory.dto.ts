import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateSubcategoryDto {
  @ApiProperty({
    description: 'ID of the parent category',
    example: 'clxxx123456789',
    required: false,
    type: String,
  })
  @IsOptional()
  @IsString()
  categoryId?: string;

  @ApiProperty({
    description: 'Name of the subcategory',
    example: 'cotton saree',
    required: false,
    type: String,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: 'Description of the subcategory',
    example: 'All Sarees Available',
    required: false,
    type: String,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  description?: string;
}