import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSubcategoryDto {
  @ApiProperty({
    description: 'ID of the parent category',
    example: 'clxxx123456789',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
  categoryId!: string;

  @ApiProperty({
    description: 'Name of the subcategory',
    example: 'cotton sarees',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
  name!: string;

  @ApiProperty({
    description: 'Description of the subcategory',
    example: 'All Saree Available',
    required: false,
    type: String,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  description?: string;
}