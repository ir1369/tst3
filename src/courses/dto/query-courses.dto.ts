import { ApiProperty } from '@nestjs/swagger';
import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumberString } from 'class-validator';

export class QueryCoursesDto {
  @ApiProperty({
    description: 'Page number for pagination',
    example: '1',
    required: false,
    default: '1',
  })
  @ApiProperty({
    description: 'Page number for pagination',
    example: '1',
    required: false,
    default: '1',
  })
  @IsOptional()
  @IsNumberString()
  page?: string = '1';

  @ApiProperty({
    description: 'Number of items per page',
    example: '10',
    required: false,
    default: '10',
  })
  @ApiProperty({
    description: 'Number of items per page',
    example: '10',
    required: false,
    default: '10',
  })
  @IsOptional()
  @IsNumberString()
  limit?: string = '10';

  @ApiProperty({
    description: 'Filter courses by category ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false,
  })
  @ApiProperty({
    description: 'Filter courses by category ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false,
  })
  @IsOptional()
  @IsString()
  categoryId?: string;
}