import { apiClient } from '@/lib/api-client';
import { getErrorMessage } from '@/lib/api-error';

export async function sendOtp({ email }) {
  try {
    const response = await apiClient.post('/api/auth/email/send-otp', {
      email,
    });

    const data = response.data;

    if (data?.status !== true && data?.success !== true) {
      throw new Error(data?.message || 'Failed to send OTP');
    }

    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to send OTP'));
  }
}
