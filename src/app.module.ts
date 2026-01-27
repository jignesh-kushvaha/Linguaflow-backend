import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthModule } from './health/health.module';
import { ResponseFormatInterceptor } from './common/interceptor/response-format.interceptor';

@Module({
  imports: [HealthModule],
  controllers: [AppController],
  providers: [
    {
      provide: 'APP_INTERCEPTOR',
      useClass: ResponseFormatInterceptor,
    },
    AppService,
  ],
})
export class AppModule {}
