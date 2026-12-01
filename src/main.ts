import { VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module';
import { AllExceptionsFilter } from './common/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  app.enableShutdownHooks();
  app.useGlobalFilters(new AllExceptionsFilter());
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Secondhand Market API')
    .setDescription('API cho chợ mua bán đồ cũ: tin đăng, đơn hàng, đánh giá')
    .setVersion('1.0')
    // JWT sent as `Authorization: Bearer <token>`; enables the Authorize button.
    .addBearerAuth()
    .addTag('App', 'Thông tin chung và cấu hình của API')
    .addTag('Health', 'Kiểm tra tình trạng ứng dụng và cơ sở dữ liệu')
    .addTag('Auth', 'Đăng ký, đăng nhập, cấp JWT')
    .addTag('Users', 'Hồ sơ người dùng và điểm uy tín')
    .addTag('Categories', 'Danh mục tin đăng (Xe cộ, Đồ điện tử...)')
    .addTag('Posts', 'Tin đăng bán đồ cũ')
    .addTag('Orders', 'Đặt mua và cập nhật trạng thái đơn hàng')
    .addTag('Reviews', 'Đánh giá người bán sau khi hoàn tất đơn')
    .build();
  SwaggerModule.setup(
    'docs',
    app,
    SwaggerModule.createDocument(app, swaggerConfig),
  );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
