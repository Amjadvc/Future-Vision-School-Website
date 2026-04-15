import { useState } from 'react';
import { STEPS } from '../constants/steps';
import { VERIFY_AUTH_VIEWS } from '@/features/auth/constants/verifyAuthViews';

export function useRegistrationSteps({
  validateStep,
  verifyAuthView,
  setVerifyAuthView,
  resetSendOtp,
  setValue,
  clearErrors,
  scrollToProgress,
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState(1);

  const isFirstStep = currentStep === 1;
  const isVerifyStep = currentStep === 4;

  const handleNext = async () => {
    const isValid = await validateStep();
    if (!isValid) return;

    const nextStep = Math.min(STEPS.length, currentStep + 1);
    setCurrentStep(nextStep);
    setMaxVisitedStep((prev) => Math.max(prev, nextStep));
    scrollToProgress();
  };

  const handleBack = () => {
    if (currentStep === 4) {
      if (verifyAuthView === VERIFY_AUTH_VIEWS.SUBMIT) {
        setVerifyAuthView(VERIFY_AUTH_VIEWS.OTP);
        return;
      }

      if (verifyAuthView === VERIFY_AUTH_VIEWS.OTP) {
        resetSendOtp();
        setVerifyAuthView(VERIFY_AUTH_VIEWS.EMAIL);
        setValue('otpCode', '', { shouldValidate: false });
        setValue('isAuthVerified', false, { shouldValidate: false });
        clearErrors(['otpCode']);
        return;
      }
    }

    setCurrentStep((prev) => Math.max(1, prev - 1));
    scrollToProgress();
  };

  return {
    currentStep,
    maxVisitedStep,
    setCurrentStep,
    isFirstStep,
    isVerifyStep,
    handleNext,
    handleBack,
  };
}
