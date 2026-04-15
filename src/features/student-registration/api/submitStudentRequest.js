import { apiClient } from '@/lib/api-client';
import { getErrorMessage } from '@/lib/api-error';
import { buildStudentRequestFormData } from '../utils/buildStudentRequestFormData';

export async function submitStudentRequest(payload) {
  try {
    const formData = buildStudentRequestFormData(payload);

    const { data } = await apiClient.post(
      '/api/dashboard/student-requests',
      formData,
    );

    return data;
  } catch (error) {
    const customError = new Error(
      getErrorMessage(error, 'Failed to submit student request'),
    );

    customError.status = error?.response?.status;
    customError.data = error?.response?.data;

    throw customError;
  }
}
