import { Check } from 'lucide-react';
import { STEPS } from '../constants/steps';
import { cx, getProgressWidth, stepStatus } from '../utils/ui.utils';
import { useLanguage } from '@/i18n/useLanguage';

function RegistrationProgress({ currentStep, maxVisitedStep, onStepClick }) {
  const { t, language } = useLanguage();

  const isRTL = language === 'ar';

  return (
    <div className="relative mx-auto flex w-full max-w-5xl items-start justify-between">
      <div className="absolute top-6 h-0.75 w-full">
        <div className="bg-app-border-soft absolute top-0 h-full w-full" />
        <div
          style={{ width: getProgressWidth(currentStep, STEPS.length) }}
          className={cx(
            'absolute h-full rounded-full transition-all duration-300',
            isRTL
              ? 'bg-linear-to-l from-blue-500 to-amber-400'
              : 'bg-linear-to-r from-blue-500 to-amber-400',
          )}
        />
      </div>

      {STEPS.map((step) => {
        const status = stepStatus(step.id, currentStep);
        const Icon = step.icon;
        const isClickable = step.id <= maxVisitedStep;

        return (
          <button
            key={step.id}
            type="button"
            onClick={() => isClickable && onStepClick(step.id)}
            className={cx(
              'relative z-10 flex w-17.5 flex-col items-center gap-2 text-center sm:min-w-22',
              isClickable ? 'cursor-pointer' : 'cursor-not-allowed',
            )}
          >
            <div
              className={cx(
                'flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-200',
                status === 'current' &&
                  'border-blue-500 bg-blue-500 text-white shadow-lg shadow-blue-200/60 dark:shadow-blue-950/40',
                status === 'complete' &&
                  'bg-app-surface-white border-blue-500 text-blue-600',
                status === 'upcoming' &&
                  'border-app-border-soft bg-app-surface-white text-app-text-subtle',
              )}
            >
              {status === 'complete' ? (
                <Check className="h-5 w-5" />
              ) : (
                <Icon className="h-5 w-5" />
              )}
            </div>

            <span
              className={cx(
                'text-[12px] font-medium sm:text-sm',
                status === 'current' && 'text-blue-600',
                status === 'complete' && 'text-app-text-body',
                status === 'upcoming' && 'text-app-text-subtle',
              )}
            >
              {t(step.labelKey)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default RegistrationProgress;
