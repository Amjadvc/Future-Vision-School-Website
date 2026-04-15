// ================================
// Student Registration Form
// Handles multi-step registration flow + phone verification + submission
// ================================
import { motion, AnimatePresence } from 'framer-motion';

import { useSubmitStudentRequestMutation } from '../hooks/useSubmitStudentRequestMutation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { validateRegistrationStep } from '../helpers/registrationValidation';
import { getRegistrationStepContent } from '../helpers/registrationStepContent.jsx';

import { VERIFY_AUTH_VIEWS } from '@/features/auth/constants/verifyAuthViews';
import { useAuthVerification } from '@/features/auth/hooks/useAuthVerification';

import RegistrationProgress from './RegistrationProgress';
import RegistrationFooter from './RegistrationFooter';

import {
  createRegistrationSchemas,
  defaultValues,
} from '../schemas/registration.schema';

import { useLanguage } from '@/i18n/useLanguage';
import { cx } from '../utils/ui.utils';
import { useRegistrationSteps } from '../hooks/useRegistrationSteps';

function StudentRegistrationForm() {
  // ================================
  // Language & Direction
  // ================================
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  // ================================
  // Phone Verification View State
  // Controls: PHONE → OTP → SUBMIT → SUCCESS
  // ================================
  const [verifyAuthView, setVerifyAuthView] = useState(VERIFY_AUTH_VIEWS.EMAIL);

  // ================================
  // Validation Schemas (dynamic based on language)
  // ================================
  const {
    programSchema,
    detailsSchema,
    documentsSchema,
    phoneOnlySchema,
    otpOnlySchema,
  } = useMemo(() => createRegistrationSchemas(t), [t]);

  const currentStepRef = useRef(1);
  const verifyAuthViewRef = useRef(VERIFY_AUTH_VIEWS.EMAIL);

  const resolver = useCallback(
    async (values, context, options) => {
      const currentStep = currentStepRef.current;
      const currentVerifyView = verifyAuthViewRef.current;

      let schema = programSchema;

      if (currentStep === 2) {
        schema = detailsSchema;
      } else if (currentStep === 3) {
        schema = documentsSchema;
      } else if (currentStep === 4) {
        if (currentVerifyView === VERIFY_AUTH_VIEWS.OTP) {
          schema = otpOnlySchema;
        } else {
          schema = phoneOnlySchema;
        }
      }

      return zodResolver(schema)(values, context, options);
    },
    [
      programSchema,
      detailsSchema,
      documentsSchema,
      phoneOnlySchema,
      otpOnlySchema,
    ],
  );

  // ================================
  // React Hook Form Setup
  // ================================
  const {
    control,
    trigger,
    register,
    watch,
    setValue,
    getValues,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver,
    defaultValues,
    mode: 'onChange',
    shouldUnregister: false,
  });

  // ================================
  // Step Validation Logic
  // Validates based on current step + verification state
  // ================================
  function validateStep() {
    return validateRegistrationStep({
      currentStep,
      verifyAuthView,
      trigger,
      getValues,
      VERIFY_AUTH_VIEWS,
    });
  }

  // ================================
  // Phone Verification Logic (OTP flow)
  // ================================
  const {
    handleSendEmailCode,
    handleResendCode,
    resendMessage,
    resendError,
    handleVerifyCode,
    isSendingOtp,
    isRegisteringStudent,
    sendOtpError,
    resetSendOtp,
  } = useAuthVerification({
    validateStep,
    getValues,
    setValue,
    setError,
    clearErrors,
    setVerifyAuthView,
    t,
  });

  // ================================
  // Scroll handling for step navigation
  // ================================
  const progressRef = useRef(null);

  const scrollToProgress = () => {
    progressRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  // ================================
  // Step Navigation Logic (Next / Back)
  // Extracted into custom hook
  // ================================
  const {
    currentStep,
    maxVisitedStep,
    setCurrentStep,
    isFirstStep,
    isVerifyStep,
    handleNext,
    handleBack,
  } = useRegistrationSteps({
    validateStep,
    verifyAuthView,
    setVerifyAuthView,
    resetSendOtp,
    setValue,
    clearErrors,
    scrollToProgress,
  });

  useEffect(() => {
    currentStepRef.current = currentStep;
  }, [currentStep]);

  useEffect(() => {
    verifyAuthViewRef.current = verifyAuthView;
  }, [verifyAuthView]);

  // ================================
  // Submit Student Request (API mutation)
  // ================================
  const {
    submitStudentRequestAsync,
    isSubmittingStudentRequest,
    error: submitStudentRequestError,
  } = useSubmitStudentRequestMutation();

  // ================================
  // Re-validate form when language changes
  // (important for translated validation messages)
  // ================================
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      validateStep();
    }
  }, [language]);

  // ================================
  // Render current step content dynamically
  // ================================
  const stepContent = getRegistrationStepContent({
    currentStep,
    control,
    register,
    errors,
    watch,
    setValue,
    setError,
    clearErrors,
    verifyAuthView,
    setVerifyAuthView,
    sendOtpError: sendOtpError?.message,
    onResendCode: handleResendCode,
    isResendingCode: isSendingOtp && verifyAuthView === VERIFY_AUTH_VIEWS.OTP,
    isSendingOtp,
    isRegisteringStudent,
    resendMessage,
    resendError,
    submitError: submitStudentRequestError?.message,
  });

  // ================================
  // Final submission handler
  // Sends full form data to API
  // ================================
  const handleFinalSubmit = async () => {
    try {
      const values = getValues();
      await submitStudentRequestAsync(values);

      // Move to success state after successful submission
      setVerifyAuthView(VERIFY_AUTH_VIEWS.SUCCESS);
    } catch (error) {
      console.error(t('registration.messages.submitFailed'), error);
    }
  };

  // ================================
  // Render
  // ================================
  return (
    <section
      dir={isRTL ? 'rtl' : 'ltr'}
      className="form relative z-10 px-4 pt-0 pb-15 lg:px-10 lg:pb-20"
    >
      <div className="relative z-10 mx-auto flex max-w-250 flex-col items-center justify-center gap-12">
        <div ref={progressRef} className="w-full">
          <RegistrationProgress
            currentStep={currentStep}
            maxVisitedStep={maxVisitedStep}
            onStepClick={setCurrentStep}
          />
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="bg-app-surface-white ring-app-border-light relative w-full overflow-hidden rounded-[40px] px-3.5 py-6 shadow-sm ring-1 sm:p-8 lg:p-12"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {stepContent}
            </motion.div>
          </AnimatePresence>

          {verifyAuthView !== VERIFY_AUTH_VIEWS.SUCCESS && (
            <RegistrationFooter
              isFirstStep={isFirstStep}
              isVerifyStep={isVerifyStep}
              verifyAuthView={verifyAuthView}
              isSendingOtp={isSendingOtp}
              isRegister={isRegisteringStudent}
              isSubmittingApplication={isSubmittingStudentRequest}
              onBack={handleBack}
              onNext={handleNext}
              onSendCode={handleSendEmailCode}
              onVerifyCode={handleVerifyCode}
              onSubmitApplication={handleFinalSubmit}
            />
          )}

          <div
            className={cx(
              'pointer-events-none absolute -top-32 z-0 h-64 w-64 rounded-full blur-3xl',
              'bg-brand-orange/5',
              isRTL ? '-left-32' : '-right-32',
            )}
          />
        </form>
      </div>
    </section>
  );
}

export default StudentRegistrationForm;
