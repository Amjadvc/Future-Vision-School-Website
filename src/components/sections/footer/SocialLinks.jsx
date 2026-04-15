import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/i18n/useLanguage';

export function SocialLinks() {
  const { t } = useLanguage();

  const socials = [
    {
      id: 'facebook',
      href: 'https://facebook.com/futurevision',
      icon: <FaFacebookF size={16} />,
      hoverClass:
        'hover:bg-blue-600 hover:border-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:border-blue-500 ',
    },
    {
      id: 'instagram',
      href: 'https://instagram.com/futurevision',
      icon: <FaInstagram size={18} />,
      hoverClass:
        'hover:bg-pink-600 hover:border-pink-600 hover:text-white dark:hover:bg-pink-500 dark:hover:border-pink-500 ',
    },
    {
      id: 'whatsapp',
      href: 'https://wa.me/11234567890',
      icon: <FaWhatsapp size={18} />,
      hoverClass:
        'hover:bg-green-500 hover:border-green-500 hover:text-white dark:hover:bg-green-400 dark:hover:border-green-400 ',
    },
  ];

  return (
    <div>
      <h3 className="text-app-text-link-strong mb-4 text-[18px] font-bold tracking-[0.18em] uppercase">
        {t('footer.socialTitle')}
      </h3>

      <p className="text-app-text-muted mb-6 max-w-xs text-[15px] leading-7">
        {t('footer.socialDescription')}
      </p>

      <div className="flex items-center gap-4">
        {socials.map((social, index) => (
          <motion.a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={t(`footer.socials.${social.id}`)}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.1, delay: index * 0.08 }}
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`border-app-border-soft text-app-text-main dark:bg-app-surface-soft dark:text-app-text-muted flex h-11 w-11 items-center justify-center rounded-full border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:hover:text-white dark:hover:shadow-lg ${social.hoverClass}`}
          >
            {social.icon}
          </motion.a>
        ))}
      </div>
    </div>
  );
}
