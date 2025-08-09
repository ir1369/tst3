import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';

export class UserStatsDto {
  @ApiProperty({
    description: 'Number of courses created (for teachers)',
    example: 5,
  })
  courses: number;

  @ApiProperty({
    description: 'Number of course enrollments (for students)',
    example: 3,
  })
  enrollments: number;
}

export class UserResponseDto {
  @ApiProperty({
    description: 'User unique identifier',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'User email address',
    example: 'john.doe@example.com',
  })
  email: string;

  @ApiProperty({
    description: 'User first name',
    example: 'John',
  })
  firstName: string;

  @ApiProperty({
    description: 'User last name',
    example: 'Doe',
  })
  lastName: string;

  @ApiProperty({
    description: 'User phone number',
    example: '+1234567890',
    required: false,
  })
  phone?: string;

  @ApiProperty({
    description: 'User role',
    enum: UserRole,
    example: UserRole.STUDENT,
  })
  role: UserRole;

  @ApiProperty({
    description: 'Email verification status',
    example: false,
  })
  emailVerified: boolean;

  @ApiProperty({
    description: 'Account creation date',
    example: '2024-01-15T10:30:00Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Last account update date',
    example: '2024-01-15T10:30:00Z',
  })
  updatedAt: Date;

  @ApiProperty({
    description: 'Last login date',
    example: '2024-01-15T10:30:00Z',
    required: false,
  })
  lastLogin?: Date;

  @ApiProperty({
    description: 'User statistics',
    type: UserStatsDto,
    required: false,
  })
  _count?: UserStatsDto;
}