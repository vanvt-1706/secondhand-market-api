import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {
  CURRENCY,
  PRICE_LIMIT,
} from './common/constants/injection-tokens.constant';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        { provide: CURRENCY, useValue: 'VND' },
        { provide: PRICE_LIMIT, useValue: 5000 },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });

  describe('config', () => {
    it('should return the injected currency and price limit', () => {
      expect(appController.getConfig()).toEqual({
        currency: 'VND',
        priceLimit: 5000,
      });
    });
  });
});
