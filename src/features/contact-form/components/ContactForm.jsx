import ContactField from './ContactField';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/i18n/useLanguage';

import { contactSchema, contactDefaultValues } from '../schemas/contact.schema';
import { useSubmitContactFormMutation } from '../hooks/useSubmitContactFormMutation';

const SUBJECT_OPTIONS = [
  { value: 'general_inquiry', key: 'general_inquiry' },
  { value: 'admissions', key: 'admissions' },
  { value: 'academic_support', key: 'academic_support' },
  { value: 'hiring', key: 'hiring' },
];

function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitErrorKey, setSubmitErrorKey] = useState('');

  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const {
    submitContactFormAsync,
    isSubmittingContactForm,
    reset: resetMutation,
  } = useSubmitContactFormMutation();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: contactDefaultValues,
    mode: 'onChange',
  });

  const isDisabled = isSubmittingContactForm;

  async function onSubmit(values) {
    try {
      setSubmitStatus(null);
      setSubmitErrorKey('');
      resetMutation();

      await submitContactFormAsync(values);

      setSubmitStatus('success');
      reset();
    } catch (error) {
      setSubmitStatus(null);
      setSubmitErrorKey('contact.form.messages.error');
      console.error(error);
    }
  }

  const fieldClassName = `
  h-[41px]! rounded-[12px] border border-app-border-field bg-app-surface-soft
  px-4 text-sm text-app-text-body shadow-none transition
  placeholder:text-app-text-subtle
  focus-visible:border-app-text-link-active focus-visible:bg-app-surface-white focus-visible:ring-2 focus-visible:ring-app-text-link-active/10
  disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-app-surface-disabled
`;

  const selectTriggerClassName = `
  h-[41px]! rounded-[12px] border border-app-border-field bg-app-surface-soft w-full
  px-4 text-sm text-app-text-body shadow-none transition
  placeholder:text-app-text-subtle
  focus:border-app-text-link-active focus:ring-2 focus:ring-app-text-link-active/10 focus-visible:bg-app-surface-white
  data-[placeholder]:text-app-text-subtle
  disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-app-surface-disabled
`;

  const textareaClassName = `
  h-25 min-h-25 w-full rounded-[12px] border border-app-border-field bg-app-surface-soft
  px-4 py-4 text-sm text-app-text-field transition outline-none
  placeholder:text-app-text-subtle
  focus:border-app-text-link-active focus:ring-2 focus:ring-app-text-link-active/10 focus-visible:bg-app-surface-white
  disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-app-surface-disabled
`;

  return (
    <div className="bg-app-surface-white h-fit w-full rounded-[32px] p-6 shadow-[0_20px_25px_-5px_rgba(15,23,42,0.15)] sm:p-8 lg:p-10">
      <div className="mb-8">
        <h2
          className={`text-app-text-main text-[28px] font-bold tracking-tight ${
            isRTL ? 'text-right' : 'text-left'
          }`}
        >
          {t('contact.form.title')}
        </h2>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className={`space-y-6 ${isDisabled ? 'opacity-80' : ''}`}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <ContactField
            label={t('contact.form.fields.first_name.label')}
            error={errors.first_name?.message}
          >
            <Input
              {...register('first_name')}
              disabled={isDisabled}
              placeholder={t('contact.form.fields.first_name.placeholder')}
              className={fieldClassName}
            />
          </ContactField>

          <ContactField
            label={t('contact.form.fields.last_name.label')}
            error={errors.last_name?.message}
          >
            <Input
              {...register('last_name')}
              disabled={isDisabled}
              placeholder={t('contact.form.fields.last_name.placeholder')}
              className={fieldClassName}
            />
          </ContactField>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <ContactField
            label={t('contact.form.fields.email.label')}
            error={errors.email?.message}
          >
            <Input
              {...register('email')}
              type="email"
              disabled={isDisabled}
              placeholder={t('contact.form.fields.email.placeholder')}
              className={fieldClassName}
              dir="ltr"
            />
          </ContactField>

          <ContactField
            label={t('contact.form.fields.subject.label')}
            error={errors.subject?.message}
          >
            <Controller
              name="subject"
              control={control}
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={isDisabled}
                >
                  <SelectTrigger className={selectTriggerClassName}>
                    <SelectValue
                      placeholder={t('contact.form.fields.subject.placeholder')}
                    />
                  </SelectTrigger>

                  <SelectContent className="border-app-border-soft disabled:bg-app-surface-disabled bg-app-surface-white rounded-2xl border">
                    {SUBJECT_OPTIONS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {t(`contact.form.subject_options.${item.key}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </ContactField>
        </div>

        <ContactField
          label={t('contact.form.fields.message.label')}
          error={errors.message?.message}
        >
          <textarea
            {...register('message')}
            disabled={isDisabled}
            placeholder={t('contact.form.fields.message.placeholder')}
            rows={6}
            className={`${textareaClassName} ${
              isRTL ? 'text-right' : 'text-left'
            }`}
          />
        </ContactField>

        {submitStatus === 'success' ? (
          <p className="text-sm font-medium text-green-600">
            {t('contact.form.messages.success')}
          </p>
        ) : null}

        {submitErrorKey ? (
          <p className="text-sm font-medium text-red-500">
            {t(submitErrorKey)}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={isDisabled}
          className="bg-brand-blue hover:bg-app-brand-blue-hover h-14 w-full cursor-pointer rounded-[12px] text-base font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmittingContactForm
            ? t('contact.form.actions.sending')
            : t('contact.form.actions.submit')}
        </Button>
      </form>
    </div>
  );
}

export default ContactForm;
