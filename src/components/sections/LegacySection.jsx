import { motion } from 'framer-motion';
import LegacyTimeline from '../ui/LegacyTimeline';
import SectionHeader from '../ui/SectionHeader';
import { useLanguage } from '@/i18n/useLanguage';

function LegacySection() {
  const { t } = useLanguage();

  return (
    <motion.section
      className="bg-app-page-gradient relative overflow-hidden px-4 pt-15 pb-15 lg:px-10 lg:pt-20 lg:pb-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="relative z-10 container mx-auto flex flex-col items-center justify-center gap-4 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SectionHeader
            subtitle={t('legacySection.subtitle')}
            title={t('legacySection.title')}
            description={t('legacySection.description')}
            align="center"
            variant="secondary"
            titleStyle="max-w-[450px]"
            descriptionStyle="max-w-2xl pt-2"
            className="items-center pb-6 lg:pb-10"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <LegacyTimeline />
        </motion.div>
      </div>

      <motion.div
        className="absolute top-10 left-1/2 h-70 w-70 -translate-x-1/2 rounded-full bg-[rgba(43,140,238,0.06)] blur-[80px]"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, delay: 0.6 }}
      />
      <motion.div
        className="absolute right-0 bottom-0 h-55 w-55 rounded-full bg-[rgba(255,140,0,0.06)] blur-[80px]"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, delay: 0.8 }}
      />
    </motion.section>
  );
}

export default LegacySection;
