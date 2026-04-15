function normalizeGalleryCategory(eventType, mediaCategory) {
  const rawValues = [eventType, mediaCategory]
    .filter(Boolean)
    .map((value) => String(value).toLowerCase());

  if (
    rawValues.some((value) =>
      ['sport', 'sports', 'football', 'basketball', 'match'].includes(value),
    )
  ) {
    return 'sports';
  }

  if (
    rawValues.some((value) =>
      [
        'academic',
        'academics',
        'activity',
        'class',
        'classroom',
        'lesson',
        'exam',
        'exams',
      ].includes(value),
    )
  ) {
    return 'academics';
  }

  return 'events';
}

export function mapGalleryEventsToImages(events = []) {
  return events.flatMap((event) => {
    if (!Array.isArray(event?.media)) return [];

    return event.media
      .filter((mediaItem) => mediaItem?.type === 'image' && mediaItem?.file_url)
      .map((mediaItem) => ({
        id: mediaItem.id,
        eventId: event.id,
        src: mediaItem.file_url,
        title: mediaItem.title || event.title || '',
        description: event.description || '',
        category: normalizeGalleryCategory(event.type, mediaItem.category),
        createdAt: mediaItem.created_at || event.created_at || null,
      }));
  });
}
