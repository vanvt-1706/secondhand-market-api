import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {
  CURRENCY,
  PRICE_LIMIT,
} from './common/constants/injection-tokens.constant';
import { GracefulShutdownService } from './common/graceful-shutdown.service';
import { HealthModule } from './health/health.module';
import { SeedModule } from './seed/seed.module';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get('DB_USERNAME'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: false,
      }),
    }),
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'secondhand-market-api',
    }),
    SeedModule,
    HealthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    GracefulShutdownService,
    { provide: CURRENCY, useValue: 'VND' },
    {
      provide: PRICE_LIMIT,
      inject: [ConfigService],
      useFactory: (config: ConfigService): number => {
        const raw = config.get<string>('MAX_PRICE');
        if (raw === undefined || raw.trim() === '') return 100_000_000;

        const limit = Number(raw);
        if (!Number.isFinite(limit)) {
          throw new Error(`MAX_PRICE must be a number, got "${raw}"`);
        }
        return limit;
      },
    },
  ],
})
export class AppModule {}
