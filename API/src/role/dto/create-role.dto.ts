import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateRoleDto {
  @ApiProperty({ example: 'ADMIN', description: 'Role name' })
  @IsString()
  name!: string;

  @ApiProperty({ example: 'Administrator role', required: false })
  @IsOptional()
  @IsString()
  description?: string;
}
