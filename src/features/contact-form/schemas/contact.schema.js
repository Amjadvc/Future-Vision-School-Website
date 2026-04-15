import { z } from 'zod';

export const contactSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(2, { message: 'contact.form.errors.first_name.min' }),

  last_name: z
    .string()
    .trim()
    .min(2, { message: 'contact.form.errors.last_name.min' }),

  email: z
    .string()
    .trim()
    .min(1, { message: 'contact.form.errors.email.required' })
    .email({ message: 'contact.form.errors.email.invalid' }),

  subject: z
    .string()
    .trim()
    .min(1, { message: 'contact.form.errors.subject.required' }),

  message: z
    .string()
    .trim()
    .min(10, { message: 'contact.form.errors.message.min' }),
});

export const contactDefaultValues = {
  first_name: '',
  last_name: '',
  email: '',
  subject: '',
  message: '',
};
