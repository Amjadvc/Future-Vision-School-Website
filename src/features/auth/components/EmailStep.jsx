import { Controller } from 'react-hook-form';
import { Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import FormField from '@/features/student-registration/components/FormField';
import { useLanguage } from '@/i18n/useLanguage';

function EmailStep({
  control,
  errors,
  sendOtpError,
  clearErrors,
  isSendingOtp,
}) {
  const { t } = useLanguage();

  const fieldClassName =
    'h-[41px]! rounded-[24px] border border-app-border-field bg-app-surface-soft px-4 text-sm text-app-text-body shadow-none transition focus-visible:border-blue-500 focus-visible:bg-app-surface-white focus-visible:ring-2 focus-visible:ring-blue-100';

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="dark:to-app-surface-soft rounded-[24px] border border-blue-100 bg-linear-to-r from-blue-50 to-slate-50 p-5 sm:rounded-[28px] sm:p-6 dark:border-blue-900/30 dark:from-blue-950/35">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white sm:h-12 sm:w-12">
            <Mail className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
          </div>

          <div className="min-w-0">
            <h2 className="text-app-text-main text-[18px] font-bold tracking-tight sm:text-[20px]">
              {t('registration.emailStep.title')}
            </h2>
            <p className="text-app-text-muted mt-2 text-sm leading-6 sm:max-w-md">
              {t('registration.emailStep.description')}
            </p>
          </div>
        </div>
      </div>

      <div className="border-app-border-soft bg-app-surface-white rounded-[24px] border p-5 shadow-sm sm:rounded-[28px] sm:p-8 lg:p-10">
        <div className="space-y-5 sm:space-y-6">
          <div>
            <h3 className="text-app-text-main text-[17px] font-bold sm:text-[18px]">
              {t('registration.emailStep.enterEmailAddress')}
            </h3>
            <p className="text-app-text-muted mt-1 text-sm leading-6">
              {t('registration.emailStep.emailCodeInfo')}
            </p>
          </div>

          {sendOtpError && (
            <div className="rounded-2xl border border-red-200/70 bg-red-50/80 px-4 py-3 text-sm leading-6 text-red-600 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-300">
              {sendOtpError}
            </div>
          )}

          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <FormField
                label={t('registration.emailStep.emailAddress')}
                error={errors.email?.message}
              >
                <Input
                  {...field}
                  type="email"
                  inputMode="email"
                  disabled={isSendingOtp}
                  placeholder={t('registration.emailStep.emailPlaceholder')}
                  className={fieldClassName}
                  dir="ltr"
                  onChange={(event) => {
                    field.onChange(event.target.value);
                    clearErrors?.('email');
                  }}
                />
              </FormField>
            )}
          />

          <div className="md:col-span-2">
            <Controller
              name="accept_marketing_email"
              control={control}
              render={({ field }) => (
                <div className="space-y-2">
                  <div className="bg-app-page-background disabled:bg-app-surface-disabled border-app-border-soft flex items-center gap-3 rounded-2xl border px-4 py-3">
                    <Checkbox
                      checked={field.value}
                      disabled={isSendingOtp}
                      onCheckedChange={(checked) => {
                        field.onChange(Boolean(checked));
                        clearErrors?.('accept_marketing_email');
                      }}
                      className="text-app-text-body border-app-border-soft mt-0.5 cursor-pointer"
                    />
                    <label className="text-app-text-muted text-sm leading-6">
                      {t('registration.emailStep.marketingConsent')}
                    </label>
                  </div>

                  {errors.accept_marketing_email && (
                    <p className="text-xs text-red-500">
                      {errors.accept_marketing_email.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmailStep;
