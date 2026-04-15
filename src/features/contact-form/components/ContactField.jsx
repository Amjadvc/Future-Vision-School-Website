import { useLanguage } from '@/i18n/useLanguage';

function ContactField({ label, error, children }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-2">
      <label className="text-app-text-main block text-sm font-semibold">
        {label}
      </label>

      {children}

      {error ? <p className="text-xs text-red-500">{t(error)}</p> : null}
    </div>
  );
}

export default ContactField;
