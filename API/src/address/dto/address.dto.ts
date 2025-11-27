import { ApiProperty } from '@nestjs/swagger';

class UserResponse {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  id!: string;

  @ApiProperty({ example: 'John' })
  firstName!: string;

  @ApiProperty({ example: 'Doe' })
  lastName!: string;

  @ApiProperty({ example: 'john@example.com' })
  emailId!: string;
}

export class AddressEntity {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174001' })
  id!: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  userId!: string;

  @ApiProperty({ example: '123 Main Street' })
  address1!: string;

  @ApiProperty({ example: 'Apt 4B', required: false })
  address2?: string;

  @ApiProperty({ example: 'Chennai' })
  city!: string;

  @ApiProperty({ example: 'Tamil Nadu' })
  state!: string;

  @ApiProperty({ example: 'India' })
  country!: string;

  @ApiProperty({ example: '600001' })
  zipCode!: string;

  @ApiProperty({ example: '2025-10-15T10:30:00.000Z' })
  createdAt!: Date;

  @ApiProperty({ example: '2025-10-15T10:30:00.000Z' })
  updatedAt!: Date;

  @ApiProperty({ type: UserResponse })
  user?: UserResponse;
}
