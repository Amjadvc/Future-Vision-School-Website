import { motion } from 'framer-motion';
import ButtonLink from '../ui/ButtonLink';
import SectionHeader from '../ui/SectionHeader';
import { useLanguage } from '@/i18n/useLanguage';

function CommunitySection() {
  const { t } = useLanguage();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="bg-brand-sky relative overflow-hidden px-4 pt-15 pb-15 lg:px-10 lg:pt-20 lg:pb-20 dark:bg-[#1a2d44]"
    >
      <div className="relative z-10 container mx-auto flex flex-col items-center justify-center gap-4 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SectionHeader
            title={t('communitySection.title')}
            description={t('communitySection.description')}
            descriptionStyle="text-[16px] lg:text-[20px] max-w-[650px]"
            className="items-center"
            align="center"
            variant="tertiary"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="flex w-full items-center justify-center"
        >
          <ButtonLink
            to="/contact"
            label={t('communitySection.buttonLabel')}
            variant="forth"
          />
        </motion.div>
      </div>

      <motion.div
        className="shape bg-brand-orange/30 dark:bg-brand-orange/10 absolute -bottom-41.5 -left-41.5 z-0 h-125 w-125 rounded-full blur-[32px]"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, delay: 0.6 }}
      />
    </motion.section>
  );
}

export default CommunitySection;
