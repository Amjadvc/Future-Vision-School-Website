import { motion } from 'framer-motion';
import ContactFaqSection from '@/features/contact-form/components/ContactFaqSection';
import SectionHeader from '../ui/SectionHeader';
import { useLanguage } from '@/i18n/useLanguage';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: 'easeOut',
    },
  }),
};

function FaqSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface-muted relative overflow-hidden px-4 pt-15 pb-15 lg:px-10 lg:pt-20 lg:pb-20 dark:bg-[#13283c]">
      <div className="relative z-10 container mx-auto flex flex-col items-center justify-center gap-4 lg:gap-8">
        <motion.div
          variants={fadeUpVariant}
          custom={0.1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeader
            subtitle={t('faq.subtitle')}
            title={t('faq.title')}
            align="center"
            variant="primary"
            titleStyle="max-w-[650px]"
            className="items-center pb-6 lg:pb-10"
          />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          custom={0.3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full"
        >
          <ContactFaqSection />
        </motion.div>
      </div>
    </section>
  );
}

export default FaqSection;
