import ProgramStep from '../components/steps/ProgramStep';
import DetailsStep from '../components/steps/DetailsStep';
import DocumentsStep from '../components/steps/DocumentsStep';
import VerifyAuthStep from '../components/steps/VerifyAuthStep';

export function getRegistrationStepContent({
  currentStep,
  control,
  register,
  errors,
  setError,
  watch,
  setValue,
  clearErrors,
  verifyAuthView,
  setVerifyAuthView,
  sendOtpError,
  onResendCode,
  isResendingCode,
  isSendingOtp,
  isRegisteringStudent,
  resendMessage,
  resendError,
  submitError,
}) {
  switch (currentStep) {
    case 1:
      return (
        <ProgramStep
          control={control}
          register={register}
          errors={errors}
          watch={watch}
          setValue={setValue}
          clearErrors={clearErrors}
        />
      );

    case 2:
      return (
        <DetailsStep
          control={control}
          register={register}
          errors={errors}
          watch={watch}
          clearErrors={clearErrors}
        />
      );

    case 3:
      return (
        <DocumentsStep
          watch={watch}
          setValue={setValue}
          errors={errors}
          setError={setError}
          clearErrors={clearErrors}
        />
      );

    case 4:
      return (
        <VerifyAuthStep
          control={control}
          errors={errors}
          watch={watch}
          setValue={setValue}
          clearErrors={clearErrors}
          verifyAuthView={verifyAuthView}
          setVerifyAuthView={setVerifyAuthView}
          sendOtpError={sendOtpError}
          onResendCode={onResendCode}
          isResendingCode={isResendingCode}
          isSendingOtp={isSendingOtp}
          isRegisteringStudent={isRegisteringStudent}
          resendMessage={resendMessage}
          resendError={resendError}
          submitError={submitError}
        />
      );

    default:
      return null;
  }
}
