import type { Category } from '../../entities/category.entity';

export const DEFAULT_CATEGORIES: Pick<Category, 'name' | 'slug'>[] = [
  { name: 'Xe co', slug: 'xe-co' },
  { name: 'Do dien tu', slug: 'do-dien-tu' },
  { name: 'Noi that', slug: 'noi-that' },
  { name: 'Sach', slug: 'sach' },
];
