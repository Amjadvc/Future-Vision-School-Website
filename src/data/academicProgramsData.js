export const getAcademicPrograms = (t) => [
  {
    id: 1,
    key: 'kindergarten',
    badge: t('academicPrograms.items.kindergarten.badge'),
    color: 'var(--color-brand-orange)',
    gradient:
      'bg-[radial-gradient(circle_at_top_left,rgba(43,140,238,0.35),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(16,42,67,0.35),transparent_50%)]',
    icon: '/assets/images/icons/acadmic-kg.svg',
    title: t('academicPrograms.items.kindergarten.title'),
    description: t('academicPrograms.items.kindergarten.description'),
    features: [
      t('academicPrograms.items.kindergarten.features.0'),
      t('academicPrograms.items.kindergarten.features.1'),
      t('academicPrograms.items.kindergarten.features.2'),
    ],
    age: t('academicPrograms.items.kindergarten.age'),
    image: '/assets/images/academic-kindergarten.webp',
    link: '/required-documents/kg',
  },
  {
    id: 2,
    key: 'elementary',
    badge: t('academicPrograms.items.elementary.badge'),
    color: 'var(--color-brand-sky)',
    gradient:
      'bg-[radial-gradient(circle_at_top_left,rgba(255,140,0,0.35),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(43,140,238,0.25),transparent_45%)]',
    icon: '/assets/images/icons/acadmic-elementary.svg',
    title: t('academicPrograms.items.elementary.title'),
    description: t('academicPrograms.items.elementary.description'),
    features: [
      t('academicPrograms.items.elementary.features.0'),
      t('academicPrograms.items.elementary.features.1'),
      t('academicPrograms.items.elementary.features.2'),
    ],
    age: t('academicPrograms.items.elementary.age'),
    image: '/assets/images/academic-elementary.webp',
    link: '/required-documents/elementary',
  },
];
