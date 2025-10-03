import { Body, Controller, NotFoundException, Post } from '@nestjs/common';
import { TwilioService } from '../services/twilio.service';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

class RequestSMSDto extends createZodDto(
  z.object({
    to: z.string().min(1).describe('Recipient phone number'),
    body: z.string().min(1).describe('Message body'),
  }),
) {}
class RequestMMSDto extends createZodDto(
  z.object({
    to: z.string().min(1).describe('Recipient phone number'),
    body: z.string().min(1).describe('Message body'),
    mediaUrl: z.url().optional().describe('Media URL for MMS'),
  }),
) {}

@Controller('twilio')
export class TwilioController {
  constructor(private readonly service: TwilioService) {}

  @Post('send-sms')
  async sendSMS(@Body() data: RequestSMSDto) {
    const { to, body } = data;
    await this.service.sendSMS(to, body);
    return { message: 'SMS sent successfully' };
  }

  @Post('send-mms')
  async sendMMS(@Body() data: RequestMMSDto) {
    const { to, body, mediaUrl } = data;
    await this.service.sendMMS(to, body, mediaUrl);
    new NotFoundException();
    return { message: 'MMS sent successfully' };
  }
}
