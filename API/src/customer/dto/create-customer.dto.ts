import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsDateString, IsBoolean, IsInt, Min } from 'class-validator';

export class CreateCustomerDto {
  @ApiPropertyOptional({ example: '1990-01-15', description: 'Date of birth' })
  @IsDateString()
  @IsOptional()
  dateOfBirth?: string;

  @ApiPropertyOptional({ example: 'Male', description: 'Gender (Male, Female, Other)' })
  @IsString()
  @IsOptional()
  gender?: string;

  @ApiPropertyOptional({ example: 'https://example.com/profile.jpg', description: 'Profile picture URL' })
  @IsString()
  @IsOptional()
  profilePicture?: string;

  @ApiPropertyOptional({ example: '9876543211', description: 'Alternate phone number' })
  @IsString()
  @IsOptional()
  alternatePhone?: string;

  @ApiPropertyOptional({ example: 'en', description: 'Preferred language (en, es, fr, etc.)' })
  @IsString()
  @IsOptional()
  preferredLanguage?: string;

  @ApiPropertyOptional({ example: true, description: 'Subscribe to newsletter' })
  @IsBoolean()
  @IsOptional()
  newsletter?: boolean;
}