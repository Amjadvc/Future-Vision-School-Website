import { Controller } from 'react-hook-form';
import { GraduationCap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  levelOptions,
  gradesByLevel,
  genderOptions,
} from '../../constants/steps';
import GradeCard from '../GradeCard';
import FormField from '../FormField';
import { useLanguage } from '@/i18n/useLanguage';

function ProgramStep({
  control,
  register,
  errors,
  watch,
  setValue,
  clearErrors,
}) {
  const { t } = useLanguage();
  const selectedLevel = watch('level');
  const availableGrades = gradesByLevel[selectedLevel] || [];

  const fieldClassName =
    'h-[41px]! rounded-[24px] border border-app-border-soft bg-app-surface-soft px-4 text-sm text-app-text-body shadow-none transition focus-visible:border-blue-500 focus-visible:bg-app-surface-white focus-visible:ring-2 focus-visible:ring-blue-100';

  const selectTriggerClassName =
    'h-[41px]! w-full rounded-[24px] border border-app-border-soft bg-app-surface-soft px-4 text-sm text-app-text-body shadow-none transition placeholder:text-app-text-subtle focus:bg-app-surface-white focus-visible:bg-app-surface-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 data-[placeholder]:text-app-text-subtle disabled:bg-app-surface-disabled disabled:cursor-not-allowed disabled:opacity-50';
  return (
    <div className="space-y-8">
      <div>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/12 dark:text-blue-300">
            <GraduationCap className="h-5 w-5" />
          </div>
          <h2 className="text-app-text-main text-[18px] font-bold tracking-tight sm:text-[24px]">
            {t('registration.programStep.chooseLevel')}
          </h2>
        </div>

        <Controller
          name="level"
          control={control}
          render={({ field }) => (
            <div className="grid gap-6 lg:grid-cols-2">
              {levelOptions.map((option) => (
                <GradeCard
                  key={option.id}
                  option={option}
                  name={field.name}
                  value={option.name}
                  checked={field.value === option.name}
                  onChange={(value) => {
                    field.onChange(value);

                    setValue('grade', '', {
                      shouldDirty: true,
                      shouldTouch: false,
                      shouldValidate: false,
                    });

                    clearErrors('level');
                    clearErrors('grade');
                  }}
                />
              ))}
            </div>
          )}
        />

        {errors.level && (
          <p className="mt-3 text-sm text-red-500">{errors.level.message}</p>
        )}
      </div>

      <div>
        <div className="border-app-border-soft mb-5 border-b pb-3">
          <h3 className="text-app-text-main text-[18px] font-bold tracking-tight">
            {t('registration.programStep.studentInformation')}
          </h3>
        </div>

        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          <FormField
            label={t('registration.programStep.firstName')}
            error={errors.first_name?.message}
          >
            <Input
              {...register('first_name')}
              placeholder={t('registration.programStep.firstName')}
              className={fieldClassName}
            />
          </FormField>

          <FormField
            label={t('registration.programStep.lastName')}
            error={errors.last_name?.message}
          >
            <Input
              {...register('last_name')}
              placeholder={t('registration.programStep.lastName')}
              className={fieldClassName}
            />
          </FormField>

          <FormField
            label={t('registration.programStep.dateOfBirth')}
            error={errors.birth_date?.message}
          >
            <Input
              {...register('birth_date')}
              type="date"
              min="2010-01-01"
              max={new Date().toISOString().split('T')[0]}
              className={fieldClassName}
            />
          </FormField>

          <Controller
            name="gender"
            control={control}
            render={({ field }) => (
              <FormField
                label={t('registration.programStep.gender')}
                error={errors.gender?.message}
              >
                <Select
                  value={field.value || ''}
                  onValueChange={(value) => {
                    field.onChange(value);
                    clearErrors('gender');
                  }}
                >
                  <SelectTrigger className={selectTriggerClassName}>
                    <SelectValue
                      placeholder={t('registration.programStep.selectGender')}
                    />
                  </SelectTrigger>
                  <SelectContent className="border-app-border-soft bg-app-surface-white rounded-2xl border">
                    {genderOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {t(option.labelKey)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormField>
            )}
          />

          <div className="md:col-span-2">
            <Controller
              name="grade"
              control={control}
              render={({ field }) => (
                <FormField
                  label={t('registration.programStep.grade')}
                  error={errors.grade?.message}
                >
                  <Select
                    value={field.value || ''}
                    onValueChange={(value) => {
                      field.onChange(value);
                      clearErrors('grade');
                    }}
                    disabled={!selectedLevel}
                  >
                    <SelectTrigger className={selectTriggerClassName}>
                      <SelectValue
                        placeholder={
                          selectedLevel
                            ? t('registration.programStep.selectGrade')
                            : t('registration.programStep.chooseLevelFirst')
                        }
                      />
                    </SelectTrigger>
                    <SelectContent className="border-app-border-soft bg-app-surface-white rounded-2xl border">
                      {availableGrades.map((grade) => (
                        <SelectItem key={grade.id} value={grade.name}>
                          {t(grade.labelKey)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgramStep;
