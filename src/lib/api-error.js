export function getErrorMessage(error, fallback = 'Something went wrong') {
  const backendMessage =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallback;

  const normalizedMessage = String(backendMessage || '').trim();

  const messageMap = {
    'The email has already been taken.':
      'registration.messages.emailAlreadyTaken',

    'Invalid OTP': 'registration.messages.invalidOtp',
  };

  return messageMap[normalizedMessage] || normalizedMessage;
}
