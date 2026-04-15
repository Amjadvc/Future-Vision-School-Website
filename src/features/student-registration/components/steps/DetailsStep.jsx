import { Input } from '@/components/ui/input';
import FormField from '../FormField';
import { useLanguage } from '@/i18n/useLanguage';

function DetailsStep({ register, errors }) {
  const { t } = useLanguage();

  const fieldClassName =
    'h-[41px]! rounded-[24px] border border-app-border-soft bg-app-surface-soft px-4 text-sm text-app-text-body shadow-none transition focus-visible:border-blue-500 focus-visible:bg-app-surface-white focus-visible:ring-2 focus-visible:ring-blue-100';

  return (
    <div className="space-y-8">
      <div className="mb-7.5">
        <h2 className="text-app-text-main text-[24px] font-bold tracking-tight">
          {t('registration.detailsStep.title')}
        </h2>
        <p className="text-app-text-muted mt-2 text-sm">
          {t('registration.detailsStep.description')}
        </p>
      </div>

      <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
        <FormField
          label={t('registration.detailsStep.fatherName')}
          error={errors.father_name?.message}
        >
          <Input
            {...register('father_name')}
            placeholder={t('registration.detailsStep.fatherName')}
            className={fieldClassName}
          />
        </FormField>

        <FormField
          label={t('registration.detailsStep.motherName')}
          error={errors.mother_name?.message}
        >
          <Input
            {...register('mother_name')}
            placeholder={t('registration.detailsStep.motherName')}
            className={fieldClassName}
          />
        </FormField>

        <div className="md:col-span-2">
          <FormField
            label={t('registration.detailsStep.homeAddress')}
            error={errors.address?.message}
          >
            <Input
              {...register('address')}
              placeholder={t('registration.detailsStep.homeAddress')}
              className={fieldClassName}
            />
          </FormField>
        </div>

        <div className="md:col-span-2">
          <FormField
            label={t('registration.detailsStep.mobilePhone')}
            error={errors.phoneNumber?.message}
          >
            <Input
              {...register('phoneNumber')}
              type="tel"
              inputMode="tel"
              placeholder={t('registration.detailsStep.mobilePhonePlaceholder')}
              className={fieldClassName}
              dir="ltr"
            />
          </FormField>
        </div>
      </div>
    </div>
  );
}

export default DetailsStep;
