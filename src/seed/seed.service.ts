import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../entities/category.entity';

const DEFAULT_CATEGORIES: Pick<Category, 'name' | 'slug'>[] = [
  { name: 'Xe co', slug: 'xe-co' },
  { name: 'Do dien tu', slug: 'do-dien-tu' },
  { name: 'Noi that', slug: 'noi-that' },
  { name: 'Sach', slug: 'sach' },
];

@Injectable()
export class SeedService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async onModuleInit(): Promise<void> {
    try {
      if ((await this.categoryRepo.count()) > 0) return;

      await this.categoryRepo
        .createQueryBuilder()
        .insert()
        .values(DEFAULT_CATEGORIES)
        .orIgnore()
        .execute();

      this.logger.log(`Đã thêm ${DEFAULT_CATEGORIES.length} danh mục mặc định`);
    } catch (error) {
      this.logger.error(
        'Failed to seed categories',
        error instanceof Error ? error.stack : String(error),
      );
    }
  }

  onModuleDestroy(): void {
    this.logger.log('Ứng dụng đang tắt, dừng SeedService');
  }
}
