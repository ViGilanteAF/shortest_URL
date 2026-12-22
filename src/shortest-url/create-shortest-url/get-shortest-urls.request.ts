import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class GetShortestUrlsQuery {
  @ApiProperty({
    description: '페이지',
    example: 1,
  })
  @Type(() => Number)
  @IsInt({ message: '숫자를 입력하세요!' })
  @Min(1, { message: '숫자를 입력하세요!' })
  @Max(1000000, { message: '페이지가 허용 범위를 초과했습니다.' })
  readonly pageNumber: number;

  @ApiProperty({ description: '페이지 네이션', example: 10, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: '숫자를 입력하세요!' })
  @Min(1, { message: '숫자를 입력하세요!' })
  // Bound each database response to limit resource exhaustion.
  @Max(100, { message: '페이지 크기는 100 이하여야 합니다.' })
  readonly pageSize: number = 10;
}
