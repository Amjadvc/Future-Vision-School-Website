import { motion } from 'framer-motion';
import { MailIcon, PhoneIcon } from '../icons/SocialIcons';
import { useLanguage } from '@/i18n/useLanguage';

function TeacherCard({ teacher, index = 0 }) {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const Icon = teacher.icon;
  const isIconComponent = typeof Icon !== 'string';

  return (
    <motion.article
      className="group bg-app-surface-soft overflow-hidden rounded-[40px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.3,
        delay: index * 0.15,
        ease: 'easeOut',
      }}
      whileHover={{
        scale: 1.02,
        transition: { duration: 0.2 },
      }}
    >
      <div className="relative">
        <div className="h-64 overflow-hidden">
          {teacher.image ? (
            <motion.img
              src={teacher.image}
              alt={teacher.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className={
                teacher.gradient || 'bg-app-surface-muted h-full w-full'
              }
            />
          )}

          <div className="absolute inset-0 bg-black/20" />
        </div>

        <motion.div
          className={`absolute -bottom-5.5 flex h-14 w-14 items-center justify-center rounded-full shadow-lg ${
            isRTL ? 'left-4' : 'right-4'
          }`}
          style={{ backgroundColor: teacher.accentColor }}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{
            delay: index * 0.15 + 0.3,
            type: 'spring',
            stiffness: 200,
          }}
        >
          {isIconComponent ? (
            <Icon size={18} className="text-white" />
          ) : (
            <img src={Icon} alt="" className="h-5 w-5" />
          )}
        </motion.div>
      </div>

      <div className="px-5 pt-7 pb-5">
        <h3
          className={`text-app-text-main text-[20px] font-bold ${isRTL ? 'text-right' : 'text-left'}`}
        >
          {teacher.name}
        </h3>

        <p
          className={`mt-2 text-sm font-bold ${isRTL ? 'text-right' : 'text-left'}`}
          style={{ color: teacher.roleColor }}
        >
          {teacher.role}
        </p>

        <p
          className={`text-app-text-body mt-3 text-[14px] ${isRTL ? 'text-right leading-7' : 'text-left'}`}
        >
          {teacher.description}
        </p>

        <div
          className={`mt-5 flex items-center gap-3 ${
            isRTL ? 'flex-row-reverse justify-end' : 'justify-start'
          }`}
        >
          <a
            href="mailto:info@futurevision-school.com"
            className={`hover:text-app-text-main text-app-text-icon bg-app-surface-white flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition`}
            aria-label={t('principalsSection.actions.emailAria', {
              name: teacher.name,
            })}
          >
            <MailIcon />
          </a>

          <a
            href="tel:+0000000000"
            className={`hover:text-app-text-main text-app-text-icon bg-app-surface-white flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition`}
            aria-label={t('principalsSection.actions.callAria', {
              name: teacher.name,
            })}
          >
            <PhoneIcon />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default TeacherCard;
