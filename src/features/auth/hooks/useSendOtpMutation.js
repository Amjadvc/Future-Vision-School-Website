import { useMutation } from '@tanstack/react-query';
import { sendOtp as sendOtpApi } from '../api/sendOtp';

export function useSendOtpMutation() {
  const {
    mutate: sendOtp,
    mutateAsync: sendOtpAsync,
    isPending: isSendingOtp,
    error,
    reset,
  } = useMutation({
    mutationFn: sendOtpApi,
  });

  return {
    sendOtp,
    sendOtpAsync,
    isSendingOtp,
    error,
    reset,
  };
}
