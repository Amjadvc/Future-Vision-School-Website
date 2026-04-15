import { useEffect, useMemo, useRef } from 'react';
import { BadgeCheck, RotateCcw, Pencil } from 'lucide-react';
import { useLanguage } from '@/i18n/useLanguage';
import { VERIFY_AUTH_VIEWS } from '../constants/verifyAuthViews';

function maskEmail(email) {
  if (!email) return '';

  const [name, domain] = email.split('@');
  if (!name || !domain) return email;

  const visiblePart = name.slice(0, 2);
  return `${visiblePart}***@${domain}`;
}

function OtpStep({
  watch,
  setValue,
  clearErrors,
  errors,
  setVerifyAuthView,
  onResendCode,
  isResendingCode,
  isRegisteringStudent,
  resendMessage,
  resendError,
}) {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const email = watch('email');
  const otpCode = watch('otpCode') || '';
  const otpRefs = useRef([]);

  const otpDigits = useMemo(
    () => Array.from({ length: 6 }, (_, index) => otpCode[index] || ''),
    [otpCode],
  );

  useEffect(() => {
    otpRefs.current[0]?.focus();
  }, []);

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const nextDigits = [...otpDigits];
    nextDigits[index] = digit;

    setValue('otpCode', nextDigits.join(''), {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === 'Backspace') {
      if (otpDigits[index]) {
        const nextDigits = [...otpDigits];
        nextDigits[index] = '';

        setValue('otpCode', nextDigits.join(''), {
          shouldValidate: true,
          shouldDirty: true,
          shouldTouch: true,
        });
      } else if (index > 0) {
        otpRefs.current[index - 1]?.focus();
      }
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }

    if (event.key === 'ArrowRight' && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (event) => {
    event.preventDefault();

    const pasted = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6);

    if (!pasted) return;

    const nextDigits = Array(6).fill('');
    pasted.split('').forEach((digit, index) => {
      nextDigits[index] = digit;
    });

    setValue('otpCode', nextDigits.join(''), {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    const nextFocusIndex = Math.min(pasted.length, 5);
    otpRefs.current[nextFocusIndex]?.focus();
  };

  const handleChangeEmail = () => {
    setValue('otpCode', '', { shouldValidate: false });
    setValue('isAuthVerified', false, { shouldValidate: false });
    clearErrors(['email', 'otpCode']);
    setVerifyAuthView(VERIFY_AUTH_VIEWS.EMAIL);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="dark:to-app-surface-soft rounded-[24px] border border-emerald-100 bg-linear-to-r from-emerald-50 to-slate-50 p-5 sm:rounded-[28px] sm:p-6 dark:border-emerald-900/30 dark:from-emerald-950/35">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white sm:h-12 sm:w-12">
            <BadgeCheck className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
          </div>

          <div className="min-w-0">
            <h2 className="text-app-text-main text-[18px] font-bold tracking-tight sm:text-[20px]">
              {t('registration.otpStep.title')}
            </h2>
            <p className="text-app-text-muted mt-2 text-sm leading-6 sm:max-w-md">
              {t('registration.otpStep.description')}{' '}
              <span className="text-app-text-main font-semibold" dir="ltr">
                {maskEmail(email)}
              </span>
              .
            </p>
          </div>
        </div>
      </div>

      <div className="border-app-border-soft bg-app-surface-white rounded-[24px] border p-5 shadow-sm sm:rounded-[28px] sm:p-8 lg:p-10">
        <div className="space-y-7 sm:space-y-8">
          <div className="flex flex-col items-center text-center">
            <div
              className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
              onPaste={handleOtpPaste}
              dir="ltr"
            >
              {otpDigits.map((digit, index) => (
                <input
                  key={index}
                  disabled={isResendingCode || isRegisteringStudent}
                  ref={(element) => {
                    otpRefs.current[index] = element;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(event) =>
                    handleOtpChange(index, event.target.value)
                  }
                  onKeyDown={(event) => handleOtpKeyDown(index, event)}
                  className="text-app-text-main disabled:bg-app-surface-disabled border-app-border-field bg-app-surface-white h-10 w-9 rounded-[12px] border text-center text-[16px] font-semibold shadow-sm transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:h-14 sm:w-14 sm:rounded-[16px] sm:text-lg"
                />
              ))}
            </div>

            {errors.otpCode?.message && (
              <p className="mt-3 text-sm text-red-500">
                {errors.otpCode.message}
              </p>
            )}
          </div>

          <div className="bg-app-surface-soft rounded-[20px] px-4 py-5 sm:px-5">
            <div className="flex flex-col items-center gap-4 text-center">
              <label className="text-app-text-muted text-sm leading-6">
                {t('registration.otpStep.didntReceive')}
              </label>

              {resendMessage ? (
                <p className="text-sm font-medium text-emerald-600 dark:text-emerald-300">
                  {resendMessage}
                </p>
              ) : null}

              {resendError ? (
                <p className="text-sm font-medium text-red-500 dark:text-red-300">
                  {resendError}
                </p>
              ) : null}

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-5">
                <button
                  type="button"
                  className="text-app-text-link-blue border-app-border-soft bg-app-surface-white hover:bg-app-surface-soft inline-flex h-11 cursor-pointer items-center justify-center rounded-full border px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60"
                  onClick={onResendCode}
                  disabled={isResendingCode || isRegisteringStudent}
                >
                  <RotateCcw
                    className={`${isRTL ? 'ml-2' : 'mr-2'} h-4 w-4 ${isResendingCode ? 'animate-spin' : ''}`}
                  />
                  {isResendingCode
                    ? t('registration.otpStep.resending')
                    : t('registration.otpStep.resendCode')}
                </button>

                <button
                  type="button"
                  disabled={isResendingCode || isRegisteringStudent}
                  className="text-app-text-body border-app-border-soft bg-app-surface-white hover:bg-app-surface-soft hover:text-app-text-main inline-flex h-11 cursor-pointer items-center justify-center rounded-full border px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60"
                  onClick={handleChangeEmail}
                >
                  <Pencil className={`${isRTL ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                  {t('registration.otpStep.changeEmail')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OtpStep;
