import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class UpdateColorDto {
  @ApiProperty({
    example: 'Dark Red',
    description: 'Color name',
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    example: '#8B0000',
    description: 'Hex code of the color',
    required: false,
  })
  @IsOptional()
  @IsString()
  hexCode?: string;
}
