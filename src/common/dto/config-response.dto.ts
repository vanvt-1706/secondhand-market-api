import { ApiProperty } from '@nestjs/swagger';

export class ConfigResponseDto {
  @ApiProperty({ example: 'VND', description: 'Đơn vị tiền tệ' })
  currency: string;

  @ApiProperty({
    example: 100000000,
    description: 'Giá tối đa của một tin đăng (MAX_PRICE)',
  })
  priceLimit: number;
}
