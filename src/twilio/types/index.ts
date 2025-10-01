import { z } from 'zod';

export const TwilioServiceOptionsSchema = z.object({
  account: z.string().min(1).describe('Twilio Account SID'),
  authToken: z.string().min(1).describe('Twilio Auth Token'),
  phoneNumber: z.string().min(1).describe('Twilio Phone Number'),
});
export type TwilioServiceOptions = z.infer<typeof TwilioServiceOptionsSchema>;
