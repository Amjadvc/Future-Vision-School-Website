import { z } from 'zod';

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'newsletter.validation.emailRequired')
    .email('newsletter.validation.emailInvalid'),
});

export const newsletterDefaultValues = {
  email: '',
};
