import { Body, Controller, Logger, Post, Req } from '@nestjs/common';
import { type Request } from 'express';
import { TwilioService } from '@/twilio/services/twilio.service';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { OnMessageAddedPayload } from '../services/conversation.service';

class SetupConversationServiceDto extends createZodDto(
  z.object({
    service: z.string().optional(),
  }),
) {}

@Controller('twilio/conversation')
export class ConverationController {
  private readonly log = new Logger(ConverationController.name);

  constructor(private readonly service: TwilioService) {}

  @Post('setup')
  async setup(@Body() body: SetupConversationServiceDto, @Req() req: Request) {
    const baseUrl = `${req.protocol}://${req.host}`;
    return this.service.conversations().setupWebhooks({
      service: body.service || 'default',
      preWebhookUrl: `${baseUrl}/twilio/conversation/preAction`,
      postWebhookUrl: `${baseUrl}/twilio/conversation/postAction`,
    });
  }

  @Post('preAction')
  async preAction(@Body() data: any) {
    return this.service.createConversation(data);
  }

  @Post('postAction')
  async postAction(@Body() data: any) {
    const evt = data as Record<string, any>;

    if (evt.EventType === 'onMessageAdded') {
      return this.service
        .conversations()
        .handleMessage(evt as OnMessageAddedPayload);
    }
    return this.service.processConversationMessage(evt);
  }

  @Post('integration')
  async integration(@Body() data: any) {
    return this.service.processConversationMessage(data);
  }
}
