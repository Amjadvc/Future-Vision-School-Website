import { MapPin } from 'lucide-react';
import { useLanguage } from '@/i18n/useLanguage';
import { CONTACT_INFO, SOCIAL_LINKS } from '@/data/contactInfoData';

function InfoItem({ icon: Icon, title, description, type }) {
  const { language } = useLanguage();

  const getHref = () => {
    if (type === 'phone') return `tel:${description}`;
    if (type === 'email') return `mailto:${description}`;
    if (type === 'address') {
      return `https://maps.app.goo.gl/cFxGC2V5opPY3VjQ9`;
    }
    return null;
  };

  const href = getHref();
  const isPhoneOrEmail = type === 'phone' || type === 'email';
  const isArabic = language === 'ar';

  const content = (
    <div className="hover:border-brand-orange/40 border-app-border-soft bg-app-surface-soft flex items-center gap-4 rounded-[20px] border px-4 py-3 transition hover:shadow-[0_10px_25px_rgba(15,23,42,0.06)]">
      <div className="bg-brand-blue flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-[0_6px_16px_rgba(255,140,0,0.15)]">
        <Icon className="h-4 w-4 text-white" strokeWidth={1.9} />
      </div>

      <div className="flex flex-wrap items-center gap-x-2 text-sm">
        <span className="text-app-text-main font-semibold">{title}:</span>

        <span
          className="text-app-text-subtle inline-block text-[12px] whitespace-nowrap"
          dir={isArabic && isPhoneOrEmail ? 'ltr' : undefined}
          style={
            isArabic && isPhoneOrEmail ? { unicodeBidi: 'isolate' } : undefined
          }
        >
          {description}
        </span>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} target="_blank" rel="noreferrer" className="block">
      {content}
    </a>
  );
}

function SocialLink({ href, label, icon: Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="border-app-border-soft text-app-text-main bg-app-surface-white hover:border-brand-blue hover:text-brand-blue flex h-12 w-12 items-center justify-center rounded-full border shadow-[0_8px_20px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(47,143,240,0.16)]"
    >
      <Icon className="h-5 w-5" />
    </a>
  );
}

function ContactInfoCard() {
  const { t } = useLanguage();

  const resolvedContactInfo = CONTACT_INFO.map((item) => ({
    ...item,
    title: t(item.titleKey),
    description: item.description ?? [t(item.descriptionKey)],
  }));

  return (
    <div className="bg-app-surface-white w-full rounded-[32px] p-6 shadow-[0_20px_25px_-5px_rgba(15,23,42,0.15)] sm:p-8 lg:p-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-brand-orange hidden h-11 w-11 items-center justify-center rounded-full sm:flex">
            <MapPin className="h-5 w-5 text-white" strokeWidth={1.8} />
          </div>

          <div>
            <h2 className="text-app-text-main text-[28px] font-bold tracking-tight">
              {t('contact.info.title')}
            </h2>
            <p className="text-app-text-subtle mt-1 text-sm">
              {t('contact.info.description')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((item) => (
            <SocialLink
              key={item.id}
              href={item.href}
              label={t(item.labelKey)}
              icon={item.icon}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {resolvedContactInfo.map((item) => (
          <InfoItem
            key={item.id}
            icon={item.icon}
            title={item.title}
            description={item.description}
            type={item.type}
          />
        ))}
      </div>
    </div>
  );
}

export default ContactInfoCard;
