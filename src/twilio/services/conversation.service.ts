import { Logger } from '@nestjs/common/services/logger.service';
import { Twilio } from 'twilio';
/**
 * Interface para el payload del webhook onMessageAdded
 */
export interface OnMessageAddedPayload {
  EventType: 'onMessageAdded';
  AccountSid: string;
  ConversationSid: string;
  MessageSid: string;
  Body: string;
  Author: string;
  ParticipantSid?: string;
  Attributes: string;
  DateCreated: string;
  Index: number;
  Media?: string; // JSON stringified array
  MessagingServiceSid?: string;
  Source: 'SDK' | 'API';
  ClientIdentity?: string;
}

export class ConversationService {
  private readonly log = new Logger(ConversationService.name);

  constructor(private readonly twilio: Twilio) {}

  async createMessageService() {}

  async setupWebhooks(options: {
    service: string;
    preWebhookUrl: string;
    postWebhookUrl: string;
  }) {
    const result = await this.twilio.conversations.v1
      .services(options.service)
      .configuration.webhooks()
      .update({
        preWebhookUrl: options.preWebhookUrl,
        method: 'POST',
        postWebhookUrl: options.postWebhookUrl,
        filters: [
          // Pre-webhooks solicitados
          'onConversationAdd',
          'onConversationUpdate',
          'onParticipantAdd',

          // Post-webhooks solicitados
          'onMessageAdded',
        ],
      });
    if (result) {
      this.log.debug('Webhooks configured successfully');
    } else {
      this.log.error('Failed to configure webhooks');
      throw new Error('Failed to configure webhooks');
    }
    return result;
  }

  async handleMessage(data: OnMessageAddedPayload): Promise<void> {
    try {
      const { ConversationSid, Author } = data;

      // Evitar responder a mensajes del sistema o del bot mismo
      if (Author === 'system' || Author === 'bot') {
        console.log('Ignorando mensaje del sistema o bot');
        return;
      }

      // Enviar mensaje de respuesta a la conversación
      const message = await this.twilio.conversations.v1
        .conversations(ConversationSid)
        .messages.create({
          author: 'bot', // Identificador de tu bot/sistema
          body: 'Esto es una prueba chaval!',
          // Opcional: agregar atributos personalizados
          attributes: JSON.stringify({
            type: 'automated_response',
            timestamp: new Date().toISOString(),
          }),
        });

      console.log('Respuesta enviada:', {
        messageSid: message.sid,
        body: message.body,
      });
    } catch (error) {
      console.error('Error enviando respuesta:', error);
      throw error;
    }
  }
}
