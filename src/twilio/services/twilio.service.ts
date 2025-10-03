import { Inject, Injectable, Logger } from '@nestjs/common';
import { Twilio } from 'twilio';
import twilioConfig from '@/config/twilio.config';
import { type ConfigType } from '@nestjs/config';
import { ConversationService } from './conversation.service';

@Injectable()
export class TwilioService {
  private readonly log = new Logger(TwilioService.name);
  private readonly client: Twilio;
  private readonly phoneNumber: string;

  private readonly threads = new Map<string, any>();

  constructor(
    @Inject(twilioConfig.KEY)
    private readonly options: ConfigType<typeof twilioConfig>,
  ) {
    this.client = new Twilio(options.account, options.authToken);
    this.phoneNumber = options.phoneNumber;
    this.log.log('TwilioService initialized');
  }

  get conversations() {
    return () => new ConversationService(this.client);
  }

  async sendSMS(to: string, body: string): Promise<void> {
    this.log.log(`Sending SMS to ${to}`);
    await this.client.messages.create({
      to,
      from: this.phoneNumber,
      body,
    });
    this.log.log(`SMS sent to ${to}`);
  }

  async sendMMS(to: string, body: string, mediaUrl?: string): Promise<void> {
    this.log.log(`Sending MMS to ${to}`);
    await this.client.messages.create({
      to,
      from: this.phoneNumber,
      body,
      sendAsMms: true,
      mediaUrl: mediaUrl ? [mediaUrl] : undefined,
    });
    this.log.log(`MMS sent to ${to}`);
  }

  processSMSWebhook(body: any): Promise<void> {
    this.log.debug('Received SMS webhook:', JSON.stringify(body, null, 2));
    return Promise.resolve();
  }

  createConversation(data: any): Promise<{ friendly_name: string }> {
    this.log.debug(
      'Creating conversation with data:',
      JSON.stringify(data, null, 2),
    );
    this.threads.set(data.sid, data);
    return Promise.resolve({ friendly_name: 'Test Conversation' });
  }

  processConversationMessage(data: any): Promise<void> {
    this.log.debug(
      'Received conversation message:',
      JSON.stringify(data, null, 2),
    );
    return Promise.resolve();
  }

  processIntegrationMessage(data: any): Promise<void> {
    this.log.debug(
      'Received integration message:',
      JSON.stringify(data, null, 2),
    );
    return Promise.resolve();
  }
}
