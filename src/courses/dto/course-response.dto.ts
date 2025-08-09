import { ApiProperty } from '@nestjs/swagger';

export class TeacherDto {
  @ApiProperty({
    description: 'Teacher ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Teacher first name',
    example: 'John',
  })
  firstName: string;

  @ApiProperty({
    description: 'Teacher last name',
    example: 'Doe',
  })
  lastName: string;
}

export class CategoryDto {
  @ApiProperty({
    description: 'Category ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Category name',
    example: 'Web Development',
  })
  name: string;
}

export class CourseDto {
  @ApiProperty({
    description: 'Course ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Course title',
    example: 'Introduction to React Development',
  })
  title: string;

  @ApiProperty({
    description: 'Course description',
    example: 'Learn the fundamentals of React development from scratch',
  })
  description: string;

  @ApiProperty({
    description: 'Course image URL',
    example: 'https://example.com/course-image.jpg',
    required: false,
  })
  imageUrl?: string;

  @ApiProperty({
    description: 'Course price in USD',
    example: 99.99,
  })
  price: number;

  @ApiProperty({
    description: 'Course publication status',
    example: true,
  })
  isPublished: boolean;

  @ApiProperty({
    description: 'Course creation date',
    example: '2024-01-15T10:30:00Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Course last update date',
    example: '2024-01-15T10:30:00Z',
  })
  updatedAt: Date;

  @ApiProperty({
    description: 'Course teacher information',
    type: TeacherDto,
  })
  teacher: TeacherDto;

  @ApiProperty({
    description: 'Course category information',
    type: CategoryDto,
  })
  category: CategoryDto;

  @ApiProperty({
    description: 'Number of enrolled students',
    example: 25,
  })
  enrollmentCount: number;
}

export class PaginatedCoursesDto {
  @ApiProperty({
    description: 'Array of courses',
    type: [CourseDto],
  })
  data: CourseDto[];

  @ApiProperty({
    description: 'Total number of courses',
    example: 100,
  })
  total: number;

  @ApiProperty({
    description: 'Current page number',
    example: 1,
  })
  page: number;

  @ApiProperty({
    description: 'Number of items per page',
    example: 10,
  })
  limit: number;

  @ApiProperty({
    description: 'Total number of pages',
    example: 10,
  })
  totalPages: number;
}