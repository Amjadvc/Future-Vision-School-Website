import { useState } from 'react';
import { VERIFY_AUTH_VIEWS } from '../constants/verifyAuthViews';
import { normalizeSyrianPhone } from '../utils/normalizeSyrianPhone';
import { useSendOtpMutation } from './useSendOtpMutation';
import { useRegisterStudentMutation } from './useRegisterStudentMutation';

export function useAuthVerification({
  validateStep,
  getValues,
  setValue,
  setError,
  clearErrors,
  setVerifyAuthView,
  t,
}) {
  const {
    sendOtpAsync,
    isSendingOtp,
    error: sendOtpError,
    reset: resetSendOtp,
  } = useSendOtpMutation();

  const {
    registerStudentAsync,
    isRegisteringStudent,
    error: registerError,
    reset: resetRegisterStudent,
  } = useRegisterStudentMutation();

  const [resendMessage, setResendMessage] = useState('');
  const [resendError, setResendError] = useState('');

  const getNormalizedPhone = () => {
    const rawPhone = (getValues('phoneNumber') || '').trim();
    const normalizedPhone = normalizeSyrianPhone(rawPhone);

    return { rawPhone, normalizedPhone };
  };

  const getEmail = () => (getValues('email') || '').trim();

  const handleSendEmailCode = async () => {
    const isValid = await validateStep();
    if (!isValid) return;

    const email = getEmail();

    if (!email) {
      setError('email', {
        type: 'manual',
        message: t('registration.validation.validEmail'),
      });
      return;
    }

    clearErrors(['email']);
    setResendMessage('');
    setResendError('');
    resetSendOtp();

    try {
      await sendOtpAsync({ email });
      setVerifyAuthView(VERIFY_AUTH_VIEWS.OTP);
    } catch (error) {
      const rawMessage = error?.message;
      const message = rawMessage?.startsWith('registration.')
        ? t(rawMessage)
        : rawMessage || t('registration.messages.verificationFailed');

      setError('otpCode', {
        type: 'manual',
        message,
      });
    }
  };

  const handleResendCode = async () => {
    const email = getEmail();

    setResendMessage('');
    setResendError('');
    clearErrors(['otpCode']);
    resetSendOtp();

    // clear OTP input when user clicks resend
    setValue('otpCode', '', {
      shouldValidate: false,
      shouldDirty: true,
      shouldTouch: false,
    });
    setValue('isAuthVerified', false, { shouldValidate: false });

    if (!email) {
      setResendError(t('registration.messages.invalidEmailRetry'));
      return;
    }

    try {
      await sendOtpAsync({ email });
      setResendMessage(t('registration.messages.resendSuccess'));
    } catch (error) {
      setResendError(error?.message || t('registration.messages.resendFailed'));
    }
  };

  const handleVerifyCode = async () => {
    const isValid = await validateStep();
    if (!isValid) return;

    const { normalizedPhone } = getNormalizedPhone();
    const email = getEmail();
    const otp = (getValues('otpCode') || '').trim();
    const marketingConsent = getValues('accept_marketing_email');

    if (!email) {
      setError('email', {
        type: 'manual',
        message: t('registration.validation.validEmail'),
      });
      return;
    }

    if (!normalizedPhone) {
      setError('phoneNumber', {
        type: 'manual',
        message: t('registration.validation.validSyrianPhoneAlt'),
      });
      return;
    }

    clearErrors(['otpCode']);
    setResendMessage('');
    setResendError('');
    resetRegisterStudent();

    const payload = {
      email,
      otp,
      phone: normalizedPhone,
      marketing_consent: !!marketingConsent,
    };

    try {
      const response = await registerStudentAsync(payload);

      if (response?.status === true || response?.success === true) {
        setValue('isAuthVerified', true, { shouldValidate: false });
        setVerifyAuthView(VERIFY_AUTH_VIEWS.SUBMIT);
      }
    } catch (error) {
      const rawMessage = error?.message;
      const message = rawMessage?.startsWith('registration.')
        ? t(rawMessage)
        : rawMessage || t('registration.messages.verificationFailed');

      setError('otpCode', {
        type: 'manual',
        message,
      });
    }
  };

  return {
    handleSendEmailCode,
    handleResendCode,
    handleVerifyCode,
    resendMessage,
    resendError,
    isSendingOtp,
    isRegisteringStudent,
    sendOtpError,
    resetSendOtp,
    registerError,
  };
}
