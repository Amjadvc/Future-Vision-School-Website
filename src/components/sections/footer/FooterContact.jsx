import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { useLanguage } from '@/i18n/useLanguage';

export function FooterContact() {
  const { t } = useLanguage();

  const contacts = [
    {
      id: 'address',
      icon: (
        <FaMapMarkerAlt className="text-brand-amber mt-1 shrink-0" size={16} />
      ),
      href: 'https://maps.app.goo.gl/cFxGC2V5opPY3VjQ9',
      external: true,
    },
    {
      id: 'email',
      icon: <FaEnvelope className="text-brand-amber shrink-0" size={15} />,
      href: 'mailto:info@futurevision.edu',
      external: false,
    },
    {
      id: 'phone',
      icon: <FaPhoneAlt className="text-brand-amber shrink-0" size={14} />,
      href: 'tel:+963944123456',
      external: false,
    },
  ];

  return (
    <div>
      <h3 className="text-app-text-link-strong mb-4 text-[18px] font-bold tracking-[0.18em] uppercase">
        {t('footer.contactTitle')}
      </h3>

      <ul className="space-y-4">
        {contacts.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className={`group hover:text-app-text-link-strong text-app-text-muted flex items-center gap-3 text-[15px] leading-6 transition-colors duration-300`}
            >
              <span className="transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </span>

              <span
                dir={
                  item.id === 'phone' || item.id === 'email' ? 'ltr' : undefined
                }
                className={
                  item.id === 'phone' || item.id === 'email'
                    ? 'inline-block text-left'
                    : ''
                }
              >
                {t(`footer.contact.${item.id}`)}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
