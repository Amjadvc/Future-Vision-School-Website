import { apiClient } from '@/lib/api-client';
import { getErrorMessage } from '@/lib/api-error';

export async function getGalleryEvents() {
  try {
    const { data } = await apiClient.get('/api/dashboard/events');

    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to fetch gallery events'));
  }
}
