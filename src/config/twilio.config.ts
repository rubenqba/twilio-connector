import { type TwilioServiceOptions } from '@/twilio/types';
import { registerAs } from '@nestjs/config';
import { z } from 'zod';

const TwilioEnvironmentVariables = z.object({
  TWILIO_ACCOUNT_SID: z.string().min(1).describe('Twilio Account SID'),
  TWILIO_AUTH_TOKEN: z.string().min(1).describe('Twilio Auth Token'),
  TWILIO_PHONE_NUMBER: z.string().min(1).describe('Twilio Phone Number'),
});

export default registerAs('twilio', (): TwilioServiceOptions => {
  const { data, error } = TwilioEnvironmentVariables.safeParse(process.env);
  if (error) {
    throw new Error(`Twilio configuration error: ${z.prettifyError(error)}`);
  }
  return {
    account: data.TWILIO_ACCOUNT_SID,
    authToken: data.TWILIO_AUTH_TOKEN,
    phoneNumber: data.TWILIO_PHONE_NUMBER,
  };
});
