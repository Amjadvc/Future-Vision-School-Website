import { useLanguage } from '@/i18n/useLanguage';

export function useRequiredDocuments() {
  const { t } = useLanguage();

  return {
    kg: {
      title: t('requiredDocumentsData.kg.title'),
      subtitle: t('requiredDocumentsData.kg.subtitle'),
      badge: t('requiredDocumentsData.kg.badge'),
      color: 'var(--color-brand-orange)',
      description: t('requiredDocumentsData.kg.description'),
      documents: [
        t('requiredDocumentsData.kg.documents.0'),
        t('requiredDocumentsData.kg.documents.1'),
        t('requiredDocumentsData.kg.documents.2'),
        t('requiredDocumentsData.kg.documents.3'),
        t('requiredDocumentsData.kg.documents.4'),
        t('requiredDocumentsData.kg.documents.5'),
        t('requiredDocumentsData.kg.documents.6'),
      ],
      notes: [
        t('requiredDocumentsData.kg.notes.0'),
        t('requiredDocumentsData.kg.notes.1'),
        t('requiredDocumentsData.kg.notes.2'),
        t('requiredDocumentsData.kg.notes.3'),
        t('requiredDocumentsData.kg.notes.4'),
      ],
    },

    elementary: {
      title: t('requiredDocumentsData.elementary.title'),
      subtitle: t('requiredDocumentsData.elementary.subtitle'),
      badge: t('requiredDocumentsData.elementary.badge'),
      color: 'var(--color-brand-sky)',
      description: t('requiredDocumentsData.elementary.description'),
      documents: [
        t('requiredDocumentsData.elementary.documents.0'),
        t('requiredDocumentsData.elementary.documents.1'),
        t('requiredDocumentsData.elementary.documents.2'),
        t('requiredDocumentsData.elementary.documents.3'),
        t('requiredDocumentsData.elementary.documents.4'),
        t('requiredDocumentsData.elementary.documents.5'),
        t('requiredDocumentsData.elementary.documents.6'),
        t('requiredDocumentsData.elementary.documents.7'),
      ],
      notes: [
        t('requiredDocumentsData.elementary.notes.0'),
        t('requiredDocumentsData.elementary.notes.1'),
        t('requiredDocumentsData.elementary.notes.2'),
        t('requiredDocumentsData.elementary.notes.3'),
        t('requiredDocumentsData.elementary.notes.4'),
      ],
    },
  };
}
