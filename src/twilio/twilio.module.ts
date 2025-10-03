import { Module } from '@nestjs/common';
import { TwilioService } from './services/twilio.service';
import { TwilioController } from './controllers/twilio.controller';
import { WebhooksController } from './controllers/webhooks.controller';
import { ConverationController } from './controllers/converation.controller';
import { ConversationService } from './services/conversation.service';

@Module({
  imports: [],
  providers: [TwilioService, ConversationService],
  controllers: [TwilioController, WebhooksController, ConverationController],
})
export class TwilioModule {}
