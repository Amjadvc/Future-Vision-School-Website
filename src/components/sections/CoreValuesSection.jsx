import SectionHeader from '../ui/SectionHeader';
import { motion } from 'framer-motion';
import { valuesData } from '../../data/valuesData';
import { useLanguage } from '../../i18n/useLanguage';

export default function CoreValuesSection() {
  const { t } = useLanguage();

  return (
    <motion.section
      className="Core-Values bg-app-page-gradient relative overflow-hidden px-4 py-15 lg:px-10 lg:py-20"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto">
        <SectionHeader
          subtitle={t('coreValues.subtitle')}
          title={t('coreValues.title')}
          description={t('coreValues.description')}
          align="center"
          variant="secondary"
          titleStyle="max-w-[450px]"
          descriptionStyle="max-w-2xl pt-2"
          className="items-center pb-6 lg:pb-10"
        />
        <div className="flex flex-wrap items-center justify-center gap-8">
          {valuesData.map((value, index) => (
            <ValueCard key={value.key} value={value} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function ValueCard({ value, delay = 0 }) {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ y: -8, scale: 1.02 }}
      className="group relative w-full max-w-92.5"
    >
      <div
        className={`absolute -inset-0.5 rounded-[32px] bg-linear-to-r ${value.gradient} opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-40 group-active:opacity-40`}
      />

      <div className="bg-app-surface-white ring-app-border-soft relative h-full overflow-hidden rounded-[32px] p-8 shadow-xl ring-1 shadow-black/5 transition-shadow duration-500 group-hover:shadow-2xl group-hover:shadow-black/10 group-active:shadow-2xl group-active:shadow-black/10">
        <div
          className={`absolute top-0 left-0 h-1 w-full bg-linear-to-r ${value.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100`}
        />

        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br ${value.gradient} shadow-lg`}
        >
          <img
            src={value.icon}
            alt={t(`coreValues.items.${value.key}.title`)}
            loading="lazy"
            decoding="async"
            className="h-8 w-8 object-contain"
          />
        </motion.div>

        <h3 className="text-app-text-main group-hover:text-app-text-main group-active:text-app-text-main mb-4 text-center text-2xl font-bold transition-colors duration-300">
          {t(`coreValues.items.${value.key}.title`)}
        </h3>

        <p className="text-app-text-muted text-center leading-relaxed">
          {t(`coreValues.items.${value.key}.description`)}
        </p>

        <div
          className={`absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-linear-to-br ${value.gradient} opacity-5 transition-opacity duration-500 group-hover:opacity-10 group-active:opacity-10`}
        />
      </div>
    </motion.div>
  );
}
