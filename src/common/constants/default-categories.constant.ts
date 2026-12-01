import type { Category } from '../../entities/category.entity';

export const DEFAULT_CATEGORIES: Pick<Category, 'name' | 'slug'>[] = [
  { name: 'Xe cộ', slug: 'xe-co' },
  { name: 'Đồ điện tử', slug: 'do-dien-tu' },
  { name: 'Nội thất', slug: 'noi-that' },
  { name: 'Sách', slug: 'sach' },
];
