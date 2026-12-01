import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { AppError } from './common/app-error';
import { ConfigResponseDto } from './common/dto/config-response.dto';
import { ErrorResponseDto } from './common/dto/error-response.dto';

@ApiTags('App')
@Controller({ version: '1' })
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Kiểm tra API còn sống' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'API đang chạy',
    schema: { type: 'string', example: 'Hello World!' },
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Lỗi hệ thống',
    type: ErrorResponseDto,
  })
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('config')
  @ApiOperation({ summary: 'Lấy cấu hình tiền tệ và giới hạn giá' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Cấu hình hiện tại',
    type: ConfigResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Lỗi hệ thống',
    type: ErrorResponseDto,
  })
  getConfig(): ConfigResponseDto {
    return this.appService.getConfig();
  }

  @Get('test/app-error')
  @ApiOperation({ summary: 'Thử lỗi POST_NOT_FOUND' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Luôn ném AppError với mã POST_NOT_FOUND',
    type: ErrorResponseDto,
  })
  throwAppError(): never {
    throw new AppError(
      'POST_NOT_FOUND',
      'Không tìm thấy tin đăng',
      HttpStatus.NOT_FOUND,
    );
  }

  @Get('test/error')
  @ApiOperation({ summary: 'Thử lỗi INTERNAL_SERVER_ERROR' })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description:
      'Luôn ném Error thường; client chỉ nhận thông điệp chung, chi tiết nằm trong log',
    type: ErrorResponseDto,
  })
  throwPlainError(): never {
    throw new Error('Lỗi thử nghiệm: kết nối database bị mất');
  }
}
