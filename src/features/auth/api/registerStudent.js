import { apiClient } from '@/lib/api-client';
import { getErrorMessage } from '@/lib/api-error';
import { setAuthToken } from '@/lib/auth-token';

export async function registerStudent(payload) {
  try {
    const { data } = await apiClient.post('/api/auth/email/register', payload);

    if (data?.status !== true && data?.success !== true) {
      throw new Error(data?.message || 'Registration failed');
    }

    const token = data?.data?.token;

    if (token) {
      setAuthToken(token);
    }

    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Registration failed'));
  }
}
