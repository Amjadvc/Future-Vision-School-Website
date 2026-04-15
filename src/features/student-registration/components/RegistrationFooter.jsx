import { ArrowRight, LoaderCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cx } from '../utils/ui.utils';
import { VERIFY_AUTH_VIEWS } from '@/features/auth/constants/verifyAuthViews';
import { useLanguage } from '@/i18n/useLanguage';

const primaryButtonClassName =
  'flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[24px] bg-brand-sky px-6 text-[16px] font-semibold text-white shadow-lg shadow-blue-200/60 transition-colors hover:bg-blue-600 dark:shadow-blue-950/35 sm:w-fit';

function RegistrationFooter({
  isFirstStep,
  isVerifyStep,
  verifyAuthView,
  isSendingOtp,
  isRegister,
  isSubmittingApplication,
  onBack,
  onNext,
  onSendCode,
  onVerifyCode,
  onSubmitApplication,
}) {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  let actionButton = null;

  const hiddenBackViews = [
    VERIFY_AUTH_VIEWS.OTP,
    VERIFY_AUTH_VIEWS.SUBMIT,
    VERIFY_AUTH_VIEWS.SUCCESS,
  ];

  const shouldShowBackButton =
    !isFirstStep &&
    (!isVerifyStep || !hiddenBackViews.includes(verifyAuthView));

  if (!isVerifyStep) {
    actionButton = (
      <Button type="button" onClick={onNext} className={primaryButtonClassName}>
        {t('registration.footer.nextStep')}
        {isRTL ? (
          <ArrowLeft className="h-4 w-4" />
        ) : (
          <ArrowRight className="h-4 w-4" />
        )}
      </Button>
    );
  }

  if (isVerifyStep && verifyAuthView === VERIFY_AUTH_VIEWS.EMAIL) {
    actionButton = (
      <Button
        type="button"
        onClick={onSendCode}
        className={primaryButtonClassName}
        disabled={isSendingOtp}
      >
        {isSendingOtp ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" />
            {t('registration.footer.sending')}
          </>
        ) : (
          t('registration.footer.sendEmailCode')
        )}
      </Button>
    );
  }

  if (isVerifyStep && verifyAuthView === VERIFY_AUTH_VIEWS.OTP) {
    actionButton = (
      <Button
        type="button"
        onClick={onVerifyCode}
        className={primaryButtonClassName}
        disabled={isRegister}
      >
        {isRegister ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" />
            {t('registration.footer.verifying')}
          </>
        ) : (
          t('registration.footer.verifyCode')
        )}
      </Button>
    );
  }

  if (isVerifyStep && verifyAuthView === VERIFY_AUTH_VIEWS.SUBMIT) {
    actionButton = (
      <Button
        type="button"
        onClick={onSubmitApplication}
        disabled={isSubmittingApplication}
        className={cx(
          primaryButtonClassName,
          'bg-brand-orange hover:bg-brand-orange-hover shadow-orange-200/60 focus:ring-2 focus:ring-orange-300 disabled:cursor-not-allowed disabled:opacity-70 dark:shadow-orange-950/30',
        )}
      >
        {isSubmittingApplication ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" />
            {t('registration.footer.submitting')}
          </>
        ) : (
          t('registration.footer.submitApplication')
        )}
      </Button>
    );
  }

  return (
    <div
      className={cx(
        'border-app-border-soft mt-5 flex flex-col-reverse gap-4 border-t pt-6 sm:flex-row sm:items-center',
        isFirstStep
          ? 'justify-end sm:justify-end'
          : shouldShowBackButton
            ? 'sm:justify-between'
            : 'justify-center sm:justify-center',
      )}
    >
      {shouldShowBackButton && (
        <Button
          type="button"
          onClick={onBack}
          variant="outline"
          className="border-app-border-soft bg-app-surface-white text-app-text-body hover:bg-app-surface-soft hover:text-app-text-main flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors"
        >
          {isRTL ? (
            <ArrowRight className="h-4 w-4" />
          ) : (
            <ArrowLeft className="h-4 w-4" />
          )}
          {t('registration.footer.back')}
        </Button>
      )}

      <div>{actionButton}</div>
    </div>
  );
}

export default RegistrationFooter;
