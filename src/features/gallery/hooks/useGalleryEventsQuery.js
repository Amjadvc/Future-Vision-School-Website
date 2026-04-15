import { useQuery } from '@tanstack/react-query';
import { getGalleryEvents } from '../api/getGalleryEvents';
import { GALLERY_QUERY_KEY } from '../utils/gallery.constants';

export function useGalleryEventsQuery() {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: GALLERY_QUERY_KEY,
    queryFn: getGalleryEvents,
  });

  return {
    galleryEventsResponse: data,
    galleryEvents: data?.data?.items ?? [],
    galleryPagination: data?.data?.pagination ?? null,
    isLoadingGalleryEvents: isLoading,
    isFetchingGalleryEvents: isFetching,
    galleryEventsError: error,
    refetchGalleryEvents: refetch,
  };
}
