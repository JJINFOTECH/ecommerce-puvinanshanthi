import { IsString, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateColorDto {
  @ApiProperty({
    example: 'Red',
    description: 'Color name',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: '#FF0000',
    description: 'Hex code of the color',
    required: false,
  })
  @IsOptional()
  @IsString()
  hexCode?: string;
}