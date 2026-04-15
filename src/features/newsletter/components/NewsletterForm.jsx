import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/useLanguage';

import {
  newsletterDefaultValues,
  newsletterSchema,
} from '../schemas/newsletter.schema';
import { subscribeNewsletter } from '../api/subscribeNewsletter';

function NewsletterForm() {
  const { t } = useLanguage();

  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
    defaultValues: newsletterDefaultValues,
    mode: 'onChange',
  });

  async function onSubmit(values) {
    try {
      setSubmitMessage('');
      setSubmitError('');

      await subscribeNewsletter(values);

      setSubmitMessage('newsletter.success');
      reset();
    } catch (error) {
      setSubmitError('newsletter.error');
      console.error(error);
    }
  }

  return (
    <div className="w-full max-w-180">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3 sm:flex-row sm:items-start"
      >
        <div className="w-full">
          <Input
            {...register('email')}
            type="email"
            placeholder={t('newsletter.placeholder')}
            className="text-app-text-main dark:text-app-text-body placeholder:text-app-text-icon dark:bg-app-surface-white dark:border-app-border-light h-14 rounded-full border border-white/20 bg-white px-6 text-[15px] shadow-[0_8px_24px_rgba(16,24,40,0.10)] focus-visible:ring-1 focus-visible:ring-white/20"
          />

          {errors.email?.message ? (
            <p className="mt-2 px-2 text-sm font-medium text-white">
              {t(errors.email.message)}
            </p>
          ) : null}

          {submitMessage ? (
            <p className="mt-2 px-2 text-sm font-medium text-white">
              {t(submitMessage)}
            </p>
          ) : null}

          {submitError ? (
            <p className="mt-2 px-2 text-sm font-medium text-red-200">
              {t(submitError)}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-brand-orange hover:bg-brand-orange-soft-hover h-14 min-w-50 cursor-pointer rounded-full px-8 py-4 text-[16px] font-bold text-white"
        >
          {isSubmitting
            ? t('newsletter.subscribing')
            : t('newsletter.subscribe')}
        </Button>
      </form>
    </div>
  );
}

export default NewsletterForm;
