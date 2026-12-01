import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ErrorResponseDto {
  @ApiProperty({
    example: 'POST_NOT_FOUND',
    description: 'Mã lỗi, mặc định là tên HTTP status',
  })
  code: string;

  @ApiProperty({ example: 'Không tìm thấy tin đăng' })
  message: string;

  @ApiPropertyOptional({
    description: 'Body gốc có cấu trúc khi lỗi không mang mã riêng',
    example: { message: 'Not Found', error: 'Not Found', statusCode: 404 },
  })
  details?: unknown;

  @ApiProperty({ example: '/v1/posts/123' })
  path: string;

  @ApiProperty({ example: '2026-12-01T02:24:08.822Z' })
  timestamp: string;
}
