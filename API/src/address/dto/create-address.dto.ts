import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

export class CreateAddressDto {
  @ApiProperty({
    description: 'User ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  @IsNotEmpty()
  userId!: string;

  @ApiProperty({
    description: 'Address type (home, work, other)',
    example: 'home',
    required: false,
    default: 'home',
  })
  @IsString()
  @IsOptional()
  addressType?: string;

  @ApiProperty({
    description: 'Full name for delivery',
    example: 'John Doe',
  })
  @IsString()
  @IsNotEmpty()
  fullName!: string;

  @ApiProperty({
    description: 'Mobile number for delivery',
    example: '9876543210',
  })
  @IsString()
  @IsNotEmpty()
  mobileNumber!: string;

  @ApiProperty({
    description: 'Primary address line',
    example: '123 Main Street',
  })
  @IsString()
  @IsNotEmpty()
  address1!: string;

  @ApiProperty({
    description: 'Secondary address line (apartment, suite, etc.)',
    example: 'Apt 4B',
    required: false,
  })
  @IsString()
  @IsOptional()
  address2?: string;

  @ApiProperty({
    description: 'Landmark',
    example: 'Near City Mall',
    required: false,
  })
  @IsString()
  @IsOptional()
  landmark?: string;

  @ApiProperty({
    description: 'City name',
    example: 'Chennai',
  })
  @IsString()
  @IsNotEmpty()
  city!: string;

  @ApiProperty({
    description: 'State or province',
    example: 'Tamil Nadu',
  })
  @IsString()
  @IsNotEmpty()
  state!: string;

  @ApiProperty({
    description: 'Country name',
    example: 'India',
  })
  @IsString()
  @IsNotEmpty()
  country!: string;

  @ApiProperty({
    description: 'Postal or ZIP code',
    example: '600001',
  })
  @IsString()
  @IsNotEmpty()
  zipCode!: string;

  @ApiProperty({
    description: 'Set as default address',
    example: false,
    required: false,
    default: false,
  })
  @IsOptional()
  isDefault?: boolean;
}
