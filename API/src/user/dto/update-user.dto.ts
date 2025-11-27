import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, MinLength, IsOptional, IsUUID, IsNotEmpty } from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({ example: 'John', description: 'First name of the user' })
  @IsString()
  @IsOptional()
  firstName?: string;

  @ApiPropertyOptional({ example: 'Doe', description: 'Last name of the user' })
  @IsString()
  @IsOptional()
  lastName?: string;

  @ApiPropertyOptional({ example: '9876543210', description: 'Mobile number of the user' })
  @IsString()
  @IsOptional()
  mobileNumber?: string;

  @ApiPropertyOptional({ example: 'john@example.com', description: 'Email of the user' })
  @IsEmail()
  @IsOptional()
  emailId?: string;

  @ApiPropertyOptional({ example: 'newPassword123', description: 'New password of the user' })
  @IsString()
  @MinLength(6)
  @IsOptional()
  password?: string;

 
   @ApiProperty({ 
     example: '550e8400-e29b-41d4-a716-446655440000', 
     description: 'Role ID (UUID)' 
   })
   @IsUUID()
   @IsNotEmpty()
   roleId!: string;
}