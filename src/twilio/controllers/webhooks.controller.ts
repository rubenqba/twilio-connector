import { Body, Controller, Post, Res, Response } from '@nestjs/common';
import { TwilioService } from '../services/twilio.service';
import { type Response as ExResponse } from 'express';
import { twiml } from 'twilio';

@Controller('twilio/webhooks')
export class WebhooksController {
  constructor(private readonly service: TwilioService) {}

  @Post('incoming-sms')
  async handleIncomingSMS(
    @Body() body: any,
    @Res({ passthrough: true }) res: ExResponse,
  ) {
    await this.service.processSMSWebhook(body);
    const response = new twiml.MessagingResponse();
    response.message('Message received. Thank you!');

    // console.log('Simulating async processing delay...');
    // await new Promise((resolve) => setTimeout(resolve, 20000));
    res.type('text/xml').send(response.toString());
  }
}
