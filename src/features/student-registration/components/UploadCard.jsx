import { useLanguage } from '@/i18n/useLanguage';
import { Upload } from 'lucide-react';

function UploadCard({
  label,
  description,
  fileName,
  error,
  inputId,
  onFileChange,
  accept = '.jpg,.jpeg,.png,.pdf',
}) {
  const { t } = useLanguage();

  return (
    <div className="group border-app-border-soft bg-app-surface-soft rounded-[28px] border p-5 transition-all duration-200 hover:shadow-sm sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="bg-app-surface-white ring-app-border-light flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ring-1 transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-14 sm:w-14">
          <Upload className="h-5 w-5 text-blue-600 sm:h-6 sm:w-6" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-app-text-main text-[18px] font-bold tracking-tight">
            {label}
          </h3>

          <p className="text-app-text-muted mt-1 max-w-md text-sm leading-6">
            {description}
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <label
              htmlFor={inputId}
              className="border-app-border-soft bg-app-surface-white text-app-text-main hover:bg-app-surface-hover inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full border px-5 text-sm font-medium transition-colors duration-200 sm:w-fit"
            >
              {t('registration.uploadCard.uploadFile')}
            </label>

            <input
              id={inputId}
              type="file"
              accept={accept}
              className="hidden"
              onChange={(e) => onFileChange(e.target.files?.[0] || null)}
            />

            <span className="text-app-text-muted min-w-0 truncate text-sm">
              {fileName || t('registration.uploadCard.noFileSelected')}
            </span>
          </div>

          {error ? <p className="mt-3 text-sm text-red-500">{error}</p> : null}
        </div>
      </div>
    </div>
  );
}

export default UploadCard;
