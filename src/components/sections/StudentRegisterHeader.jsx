import { motion } from 'framer-motion';
import Badge from '../ui/Badge';
import SectionHeader from '../ui/SectionHeader';
import { useLanguage } from '@/i18n/useLanguage';

const contentContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.2,
    },
  },
};

const contentItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

function StudentRegisterHeader() {
  const { t } = useLanguage();

  return (
    <motion.section
      className="relative overflow-hidden px-4 pt-15 pb-2.5 lg:px-10 lg:pt-20 lg:pb-6"
      variants={contentContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="relative z-10 container mx-auto flex flex-col items-center justify-center gap-4">
        <motion.div variants={contentItem}>
          <Badge
            text={t('studentRegister.badge')}
            icon="/assets/images/icons/badge-register.svg"
            iconLable="check"
            className="bg-brand-sky/10 text-app-text-link-blue border border-[rgba(43,140,238,0.2)] px-3 py-1.5 text-[12px] tracking-[0.6px] uppercase"
          />
        </motion.div>

        <motion.div variants={contentItem}>
          <SectionHeader
            title={t('studentRegister.title')}
            description={t('studentRegister.description')}
            align="center"
            variant="secondary"
            titleStyle="max-w-[450px]"
            descriptionStyle="max-w-2xl pt-2"
            className="items-center pb-6 lg:pb-10"
          />
        </motion.div>
      </div>
    </motion.section>
  );
}

export default StudentRegisterHeader;
