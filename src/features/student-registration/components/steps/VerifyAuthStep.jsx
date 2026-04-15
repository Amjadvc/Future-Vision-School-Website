import EmailStep from '@/features/auth/components/EmailStep';
import OtpStep from '@/features/auth/components/OTPStep';
import SubmitApplicationStep from './SubmitApplicationStep';
import SubmissionSuccessStep from './SubmissionSuccessStep';

function VerifyAuthStep(props) {
  const { verifyAuthView } = props;

  if (verifyAuthView === 'email') {
    return <EmailStep {...props} />;
  }

  if (verifyAuthView === 'otp') {
    return <OtpStep {...props} />;
  }

  if (verifyAuthView === 'submit') {
    return <SubmitApplicationStep {...props} />;
  }

  if (verifyAuthView === 'success') {
    return <SubmissionSuccessStep {...props} />;
  }

  return null;
}

export default VerifyAuthStep;
