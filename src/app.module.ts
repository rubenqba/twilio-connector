import { Module } from '@nestjs/common';
import { TwilioModule } from '@/twilio/twilio.module';
import { ConfigModule } from '@nestjs/config';
import twilioConfig from './config/twilio.config';
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ZodSerializerInterceptor, ZodValidationPipe } from 'nestjs-zod';
import { ZodHttpExceptionFilter } from './common/filters/zod-exception.filter';

@Module({
  imports: [
    ConfigModule.forRoot({
      expandVariables: true,
      envFilePath: ['.env.local', '.env'],
      isGlobal: true,
      load: [twilioConfig],
    }),
    TwilioModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_PIPE,
      useClass: ZodValidationPipe,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ZodSerializerInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: ZodHttpExceptionFilter,
    },
  ],
})
export class AppModule {}
