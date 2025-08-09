import { IsOptional, IsString, IsNumberString } from 'class-validator';

export class QueryCoursesDto {
  @IsOptional()
  @IsNumberString()
  page?: string = '1';

  @IsOptional()
  @IsNumberString()
  limit?: string = '10';

  @IsOptional()
  @IsString()
  categoryId?: string;
}