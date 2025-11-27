import { IsString, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';



export class UpdateSizeDto {
  @ApiProperty({
    example: 'L',
    description: 'Size value',
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;
}