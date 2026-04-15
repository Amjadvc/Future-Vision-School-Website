import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { HiOutlineClipboardDocumentCheck } from 'react-icons/hi2';
import { useLanguage } from '@/i18n/useLanguage';

function SubmissionSuccessStep() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,var(--color-brand-sky)_0%,var(--color-brand-orange)_100%)] p-6 text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:rounded-[36px] sm:p-8">
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <div className="bg-brand-amber flex h-16 w-16 shrink-0 items-center justify-center rounded-full ring-1 ring-white/20 backdrop-blur-md sm:h-20 sm:w-20">
              <HiOutlineClipboardDocumentCheck className="h-8 w-8 text-white sm:h-10 sm:w-10" />
            </div>

            <div className="max-w-2xl">
              <span className="inline-flex items-start rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white/90 uppercase ring-1 ring-white/15 backdrop-blur-sm sm:items-center">
                {t('registration.successStep.badge')}
              </span>

              <h2 className="mt-3 text-[24px] leading-tight font-bold tracking-tight text-white sm:text-[38px]">
                {t('registration.successStep.title')}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/90 sm:text-base">
                {t('registration.successStep.description')}
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
            <a
              href="https://apps.apple.com/"
              target="_blank"
              rel="noreferrer"
              className="bg-app-surface-white text-app-text-main hover:bg-app-surface-soft inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold shadow-[0_10px_30px_-12px_rgba(15,23,42,0.45)] transition hover:-translate-y-0.5"
            >
              <FaApple className="h-4 w-4" />
              {t('registration.successStep.appStore')}
            </a>

            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/12 px-6 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/18"
            >
              <FaGooglePlay className="h-4 w-4" />
              {t('registration.successStep.googlePlay')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubmissionSuccessStep;
