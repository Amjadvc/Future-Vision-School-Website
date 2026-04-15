import { useMemo, useState } from 'react';
import {
  GALLERY_FILTERS,
  INITIAL_ITEMS,
  LOAD_MORE_STEP,
} from '../utils/gallery.constants';
import { mapGalleryEventsToImages } from '../utils/gallery.mappers';

export function useGalleryImages(events = []) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openedCard, setOpenedCard] = useState(null);
  const [loadMoreCount, setLoadMoreCount] = useState(0);

  const allImages = useMemo(() => mapGalleryEventsToImages(events), [events]);

  const filteredImages = useMemo(() => {
    if (activeFilter === 'all') return allImages;
    return allImages.filter((image) => image.category === activeFilter);
  }, [activeFilter, allImages]);

  const visibleCount = Math.min(
    INITIAL_ITEMS + loadMoreCount * LOAD_MORE_STEP,
    filteredImages.length,
  );

  const visibleImages = useMemo(() => {
    return filteredImages.slice(0, visibleCount);
  }, [filteredImages, visibleCount]);

  const hasMoreImages = visibleCount < filteredImages.length;

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setOpenedCard(null);
    setLoadMoreCount(0);
  };

  const handleToggleCard = (id) => {
    setOpenedCard((prev) => (prev === id ? null : id));
  };

  const handleLoadMore = () => {
    if (!hasMoreImages) return;
    setLoadMoreCount((prev) => prev + 1);
  };

  return {
    filters: GALLERY_FILTERS,
    activeFilter,
    openedCard,
    filteredImages,
    visibleImages,
    hasMoreImages,
    handleFilterChange,
    handleToggleCard,
    handleLoadMore,
  };
}
