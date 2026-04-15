export const getLegacyRows = (t) => [
  {
    id: 1,
    markerColor: 'blue',
    left: {
      type: 'content',
      year: t('legacyTimeline.items.foundation.year'),
      title: t('legacyTimeline.items.foundation.title'),
      description: t('legacyTimeline.items.foundation.description'),
      accent: 'left',
      color: 'blue',
    },
    right: {
      type: 'image',
      image: '/assets/images/legacy-foundation.webp',
      alt: t('legacyTimeline.items.foundation.imageAlt'),
    },
  },
  {
    id: 2,
    markerColor: 'orange',
    left: {
      type: 'image',
      image: '/assets/images/legacy-modern.webp',
      alt: t('legacyTimeline.items.scienceWing.imageAlt'),
    },
    right: {
      type: 'content',
      year: t('legacyTimeline.items.scienceWing.year'),
      title: t('legacyTimeline.items.scienceWing.title'),
      description: t('legacyTimeline.items.scienceWing.description'),
      accent: 'right',
      color: 'orange',
    },
  },
  {
    id: 3,
    markerColor: 'blue',
    left: {
      type: 'content',
      year: t('legacyTimeline.items.digitalIntegration.year'),
      title: t('legacyTimeline.items.digitalIntegration.title'),
      description: t('legacyTimeline.items.digitalIntegration.description'),
      accent: 'left',
      color: 'blue',
    },
    right: {
      type: 'image',
      image: '/assets/images/legacy-digital.webp',
      alt: t('legacyTimeline.items.digitalIntegration.imageAlt'),
    },
  },
  {
    id: 4,
    markerColor: 'orange',
    left: {
      type: 'image',
      image: '/assets/images/legacy-nature.webp',
      alt: t('legacyTimeline.items.greenCampus.imageAlt'),
    },
    right: {
      type: 'content',
      year: t('legacyTimeline.items.greenCampus.year'),
      title: t('legacyTimeline.items.greenCampus.title'),
      description: t('legacyTimeline.items.greenCampus.description'),
      accent: 'right',
      color: 'orange',
    },
  },
];
