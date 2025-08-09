import { ApiProperty } from '@nestjs/swagger';
import { CourseDto } from '../../courses/dto/course-response.dto';

export class StudentDto {
  @ApiProperty({
    description: 'Student ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Student first name',
    example: 'John',
  })
  firstName: string;

  @ApiProperty({
    description: 'Student last name',
    example: 'Doe',
  })
  lastName: string;

  @ApiProperty({
    description: 'Student email',
    example: 'john.doe@example.com',
  })
  email: string;
}

export class EnrollmentDto {
  @ApiProperty({
    description: 'Enrollment ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Enrollment date',
    example: '2024-01-15T10:30:00Z',
  })
  enrolledAt: Date;

  @ApiProperty({
    description: 'Course information',
    type: CourseDto,
  })
  course: CourseDto;
}

export class StudentEnrollmentDto {
  @ApiProperty({
    description: 'Enrollment ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Enrollment date',
    example: '2024-01-15T10:30:00Z',
  })
  enrolledAt: Date;

  @ApiProperty({
    description: 'Student information',
    type: StudentDto,
  })
  student: StudentDto;

  @ApiProperty({
    description: 'Course information',
    type: () => ({
      id: 'string',
      title: 'string',
    }),
  })
  course: {
    id: string;
    title: string;
  };
}