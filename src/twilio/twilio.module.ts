import { Module } from '@nestjs/common';
import { TwilioService } from './twilio.service';
import { TwilioController } from './controllers/twilio.controller';
import { WebhooksController } from './controllers/webhooks.controller';
import { ConverationController } from './controllers/converation.controller';

@Module({
  imports: [],
  providers: [TwilioService],
  controllers: [TwilioController, WebhooksController, ConverationController],
})
export class TwilioModule {}
