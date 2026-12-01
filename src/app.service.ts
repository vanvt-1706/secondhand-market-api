import { Inject, Injectable } from '@nestjs/common';
import {
  CURRENCY,
  PRICE_LIMIT,
} from './common/constants/injection-tokens.constant';

@Injectable()
export class AppService {
  constructor(
    @Inject(CURRENCY) private readonly currency: string,
    @Inject(PRICE_LIMIT) private readonly priceLimit: number,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  getConfig(): { currency: string; priceLimit: number } {
    return { currency: this.currency, priceLimit: this.priceLimit };
  }
}
