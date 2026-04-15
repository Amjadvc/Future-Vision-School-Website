import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/i18n/useLanguage';

function SubmitApplicationStep({ submitError }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="group border-app-border-soft dark:from-app-surface-soft from-app-surface-white relative overflow-hidden rounded-[28px] border bg-linear-to-br via-blue-50/60 to-orange-50/40 p-5 shadow-[0_18px_50px_-24px_rgba(43,127,255,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_70px_-24px_rgba(43,127,255,0.45)] sm:rounded-[32px] sm:p-7 dark:via-blue-900/20 dark:to-orange-900/20">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute -top-10 -right-10 h-28 w-28 animate-pulse rounded-full bg-[#2b7fff]/30 blur-3xl sm:h-36 sm:w-36" />
          <div className="absolute -bottom-10 -left-10 h-28 w-28 animate-pulse rounded-full bg-orange-200/40 blur-3xl sm:h-36 sm:w-36" />
        </div>

        <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:gap-5">
          <div className="bg-brand-orange relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg shadow-orange-200/60 sm:h-14 sm:w-14 dark:shadow-orange-950/30">
            <span className="bg-brand-orange absolute inset-0 animate-ping rounded-2xl opacity-40" />
            <CheckCircle2 className="relative h-5 w-5 sm:h-6 sm:w-6" />
          </div>

          <div className="flex-1">
            <h2 className="text-app-text-main text-[22px] font-bold tracking-tight sm:text-[28px]">
              {t('registration.submitStep.title')}
            </h2>

            <p className="text-app-text-muted mt-2 text-sm leading-6 sm:text-[15px] sm:leading-7">
              {t('registration.submitStep.description')}
            </p>
          </div>
        </div>
      </div>

      {submitError ? (
        <div className="rounded-2xl border border-red-200/70 bg-red-50/80 px-4 py-3 text-sm text-red-600 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-300">
          {submitError}
        </div>
      ) : null}
    </div>
  );
}

export default SubmitApplicationStep;
