import UploadCard from '../UploadCard';
import { useLanguage } from '@/i18n/useLanguage';

function DocumentsStep({ watch, setValue, errors, clearErrors, setError }) {
  const { t } = useLanguage();

  const selectedLevel = watch('level');
  const selectedGrade = watch('grade');

  const birthCertificateFile = watch('birth_certificate');
  const familyBookFile = watch('family_book');
  const studentPhotoFile = watch('student_photo');
  const lastClassCertificationFile = watch('last_class_certification');

  const requiresLastClassCertification =
    selectedLevel === 'Elementary' &&
    ['Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'].includes(
      selectedGrade,
    );

  const allowedTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'application/pdf',
  ];

  const maxFileSize = 5 * 1024 * 1024;

  const handleFileChange = (fieldName, file) => {
    clearErrors(fieldName);

    if (!file) {
      setValue(fieldName, null, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });
      return;
    }

    if (!allowedTypes.includes(file.type)) {
      setValue(fieldName, null, {
        shouldValidate: false,
        shouldDirty: true,
        shouldTouch: true,
      });

      setError(fieldName, {
        type: 'manual',
        message: t('registration.validation.validFileType'),
      });
      return;
    }

    if (file.size > maxFileSize) {
      setValue(fieldName, null, {
        shouldValidate: false,
        shouldDirty: true,
        shouldTouch: true,
      });

      setError(fieldName, {
        type: 'manual',
        message: t('registration.validation.maxFileSize'),
      });
      return;
    }

    setValue(fieldName, file, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  return (
    <div className="space-y-6">
      <div className="mb-7.5">
        <h2 className="text-app-text-main text-[24px] font-bold tracking-tight">
          {t('registration.documentsStep.title')}
        </h2>
        <p className="text-app-text-muted mt-2 text-sm">
          {t('registration.documentsStep.description')}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <UploadCard
          label={t('registration.documentsStep.birthCertificate')}
          description={t(
            'registration.documentsStep.birthCertificateDescription',
          )}
          fileName={birthCertificateFile?.name || ''}
          error={errors.birth_certificate?.message}
          inputId="birth_certificate"
          onFileChange={(file) => handleFileChange('birth_certificate', file)}
        />

        <UploadCard
          label={t('registration.documentsStep.familyBook')}
          description={t('registration.documentsStep.familyBookDescription')}
          fileName={familyBookFile?.name || ''}
          error={errors.family_book?.message}
          inputId="family_book"
          onFileChange={(file) => handleFileChange('family_book', file)}
        />

        <UploadCard
          label={t('registration.documentsStep.studentPhoto')}
          description={t('registration.documentsStep.studentPhotoDescription')}
          fileName={studentPhotoFile?.name || ''}
          error={errors.student_photo?.message}
          inputId="student_photo"
          onFileChange={(file) => handleFileChange('student_photo', file)}
        />

        {requiresLastClassCertification && (
          <UploadCard
            label={t('registration.documentsStep.lastClassCertification')}
            description={t(
              'registration.documentsStep.lastClassCertificationDescription',
            )}
            fileName={lastClassCertificationFile?.name || ''}
            error={errors.last_class_certification?.message}
            inputId="last_class_certification"
            onFileChange={(file) =>
              handleFileChange('last_class_certification', file)
            }
          />
        )}
      </div>
    </div>
  );
}

export default DocumentsStep;
