import { Injectable, Logger, OnApplicationShutdown } from '@nestjs/common';
import { setTimeout as sleep } from 'node:timers/promises';

@Injectable()
export class GracefulShutdownService implements OnApplicationShutdown {
  private readonly logger = new Logger(GracefulShutdownService.name);

  async onApplicationShutdown(signal?: string): Promise<void> {
    this.logger.log(`Nhận tín hiệu ${signal ?? '(không có, gọi app.close())'}`);

    await sleep(500);

    this.logger.log('Đã dọn dẹp xong, ứng dụng thoát');
  }
}
