import { Body, Controller, Get, Logger } from '@nestjs/common';
import { TwilioService } from '../twilio.service';

@Controller('conversation')
export class ConverationController {
  private readonly log = new Logger(ConverationController.name);

  constructor(private readonly service: TwilioService) {}

  @Get('preAction')
  async preAction(@Body() data: any) {
    return this.service.createConversation(data);
  }

  @Get('postAction')
  async postAction(@Body() data: any) {
    return this.service.processConversationMessage(data);
  }
}
