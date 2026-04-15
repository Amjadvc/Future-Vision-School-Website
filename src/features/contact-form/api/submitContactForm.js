import { apiClient } from '@/lib/api-client';
import { getErrorMessage } from '@/lib/api-error';

export async function submitContactForm(payload) {
  try {
    const { data } = await apiClient.post(
      '/api/guest-contact-messages',
      payload,
    );

    return data;
  } catch (error) {
    const customError = new Error(
      getErrorMessage(error, 'Failed to submit contact message'),
    );

    customError.status = error?.response?.status;
    customError.data = error?.response?.data;

    throw customError;
  }
}
