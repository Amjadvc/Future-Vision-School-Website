import { useLanguage } from '@/i18n/useLanguage';
import { cx } from '../utils/ui.utils';

function GradeCard({ option, value, checked, onChange, name }) {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <label className="block cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="peer sr-only"
      />

      <div
        className={cx(
          'group relative overflow-hidden rounded-[28px] border transition-all duration-200',
          isRTL ? 'text-right' : 'text-left',
          'hover:-translate-y-0.5 hover:shadow-xl',
          checked
            ? 'border-blue-500 shadow-lg ring-2 shadow-blue-100/60 ring-blue-100 dark:shadow-blue-950/30'
            : 'border-app-border-soft hover:border-app-border-muted',
        )}
      >
        <div className="relative h-50 w-full sm:h-65">
          <img
            src={option.image}
            alt={t(option.titleKey)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/40 to-transparent" />

          {checked && (
            <span
              className={cx(
                'text-app-text-main absolute top-4 rounded-full bg-(--app-surface-white)/90 px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur',
                isRTL ? 'left-4' : 'right-4',
              )}
            >
              {t('registration.gradeCard.selected')}
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <h3 className="text-[20px] font-semibold tracking-tight sm:text-2xl">
              {t(option.titleKey)}
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/85">
              {t(option.descriptionKey)}
            </p>
          </div>
        </div>
      </div>
    </label>
  );
}

export default GradeCard;
