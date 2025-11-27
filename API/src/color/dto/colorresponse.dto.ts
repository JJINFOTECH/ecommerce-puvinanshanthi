import { ApiProperty } from "@nestjs/swagger";

export class ColorResponseDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id!: string;

  @ApiProperty({
    example: 'Red',
  })
  name!: string;

  @ApiProperty({
    example: '#FF0000',
  })
  hexCode?: string;
}