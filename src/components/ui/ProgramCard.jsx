import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CheckCircle from '../icons/CheckCircle';
import { useLanguage } from '@/i18n/useLanguage';

function ProgramCard({ program }) {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <motion.article
      className="border-app-border-soft bg-app-surface-white overflow-hidden rounded-[40px] border shadow-[0_12px_30px_rgba(16,42,67,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(16,42,67,0.12)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.28)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.36)]"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <div className="relative h-55 overflow-hidden lg:h-64">
        <img
          src={program.image}
          alt={program.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-tr from-[#0f172a]/35 via-[#0f766e]/15 to-[#f59e0b]/20" />
        <div className={`absolute inset-0 ${program.gradient}`} />
        <span
          className="absolute bottom-4 left-4 rounded-full px-4 py-1 text-xs font-bold text-white"
          style={{ backgroundColor: program.color }}
        >
          {program.badge}
        </span>
      </div>

      <div className="p-6 lg:p-8">
        <div className="mb-5 flex items-center gap-3">
          <figure
            className="border-app-border-soft bg-app-surface-soft flex h-12 w-12 items-center justify-center rounded-full border"
            style={{
              backgroundColor: `color-mix(in srgb, ${program.color} 10%, var(--app-surface-white))`,
            }}
          >
            <img src={program.icon} alt={program.title} />
          </figure>

          <h3 className="text-app-text-main text-[24px] font-bold">
            {program.title}
          </h3>
        </div>

        <p className="text-app-text-body mb-6 text-[15px]">
          {program.description}
        </p>

        <ul className="space-y-3">
          {program.features.map((item, index) => (
            <li
              key={index}
              className="text-app-text-body flex items-center gap-3 text-[15px] lg:text-[16px]"
            >
              <CheckCircle color={program.color} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="border-app-border-soft mt-8 flex items-center justify-between border-t pt-5">
          <span className="text-app-text-muted text-[11px] font-semibold sm:text-sm">
            {program.age}
          </span>

          <Link
            to={program.link}
            className="text-app-text-link-blue hover:text-app-text-link-active inline-flex items-center gap-2 text-sm font-bold transition"
          >
            {t('academicPrograms.actions.requiredDocuments')}

            <span aria-hidden="true" className={isRTL ? 'rotate-180' : ''}>
              →
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default ProgramCard;
