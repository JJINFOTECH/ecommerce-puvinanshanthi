import { IsNotEmpty, IsOptional, IsString, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({
    description: 'Name of the category',
    example: 'Silk Sarees',
    type: String,
  })
  @IsNotEmpty()
  @IsString()
  name!: string;

  @ApiProperty({
    description: 'Description of the category',
    example: 'All silk sarees items and collections',
    required: false,
    type: String,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  imageUrl?: string; 

  @ApiProperty({
    description: 'Human category ID (Men, Women, Kids)',
    example: 'clxxx123456789',
    required: false,
    type: String,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  humanCategoryId?: string;

  @ApiProperty({
    description: 'Active status',
    example: true,
    required: false,
    type: Boolean,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}