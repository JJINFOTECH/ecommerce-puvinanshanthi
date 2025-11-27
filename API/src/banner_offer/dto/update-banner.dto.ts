import { IsString, IsOptional, IsDateString, IsEnum, IsBoolean, ValidateIf } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export enum BannerStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export class UpdateBannerDto {
  @ApiPropertyOptional({ description: 'Banner title' })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ description: 'Banner offer/promotion text' })
  @IsString()
  @IsOptional()
  offer?: string;

  @ApiPropertyOptional({ description: 'Banner description' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ description: 'Banner image URL' })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiPropertyOptional({ description: 'Website/route URL for banner link' })
  @IsString()
  @IsOptional()
  websiteUrl?: string;

  @ApiPropertyOptional({ description: 'Banner category' })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({ 
    description: 'Is banner active all time. If changed to true, endDate will be set to null. If changed to false, both dates are required',
  })
  @IsBoolean()
  @IsOptional()
  isAllTime?: boolean;

  @ApiPropertyOptional({ 
    description: 'Banner start date (required if isAllTime is false)',
    example: '2024-01-01'
  })
  @IsDateString({}, { message: 'Start date must be a valid date string' })
  @IsOptional()
  startDate?: string;

  @ApiPropertyOptional({ 
    description: 'Banner end date (required if isAllTime is false). Set to null for all-time banners',
    example: '2024-12-31'
  })
  @IsDateString({}, { message: 'End date must be a valid date string' })
  @IsOptional()
  endDate?: string;

  @ApiPropertyOptional({ 
    description: 'Banner status', 
    enum: BannerStatus 
  })
  @IsEnum(BannerStatus)
  @IsOptional()
  status?: BannerStatus;
}