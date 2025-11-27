import { IsString, IsOptional, IsDateString, IsEnum, IsNotEmpty, IsBoolean, ValidateIf } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum BannerStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export class CreateBannerDto {
  @ApiProperty({ description: 'Banner title' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ description: 'Banner offer/promotion text' })
  @IsString()
  @IsNotEmpty()
  offer!: string;

  @ApiPropertyOptional({ description: 'Banner description' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Banner image URL' })
  @IsString()
  @IsNotEmpty()
  imageUrl!: string;

  @ApiProperty({ description: 'Website/route URL for banner link' })
  @IsString()
  @IsNotEmpty()
  websiteUrl!: string;

  @ApiProperty({ description: 'Banner category' })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiProperty({ 
    description: 'Is banner active all time. If true, startDate will be set to creation date and endDate will be null',
    default: false 
  })
  @IsBoolean()
  isAllTime!: boolean;

  @ApiPropertyOptional({ 
    description: 'Banner start date (required only if isAllTime is false). If isAllTime is true, this will be auto-set to creation date by backend',
    example: '2024-01-01'
  })
  @ValidateIf(o => o.isAllTime === false)
  @IsNotEmpty({ message: 'Start date is required when isAllTime is false' })
  @IsDateString({}, { message: 'Start date must be a valid date string' })
  @IsOptional()
  startDate?: string;

  @ApiPropertyOptional({ 
    description: 'Banner end date (required only if isAllTime is false). If isAllTime is true, this will remain null for later updates',
    example: '2024-12-31'
  })
  @ValidateIf(o => o.isAllTime === false)
  @IsNotEmpty({ message: 'End date is required when isAllTime is false' })
  @IsDateString({}, { message: 'End date must be a valid date string' })
  @IsOptional()
  endDate?: string;

  @ApiPropertyOptional({ 
    description: 'Banner status', 
    enum: BannerStatus, 
    default: BannerStatus.ACTIVE 
  })
  @IsEnum(BannerStatus)
  @IsOptional()
  status?: BannerStatus;
}