import Badge from '../ui/Badge';
import PageDescrption from '../ui/PageDescrption';
import PageTitle from '../ui/PageTitle';
import ButtonLink from '../ui/ButtonLink';
import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/useLanguage';

function AcademicHeroSection() {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="hero bg-app-surface-white relative overflow-hidden px-4 pt-15 pb-15 lg:px-10 lg:pt-20 lg:pb-20">
      <motion.div
        className="relative z-10 container mx-auto flex flex-col items-center justify-center gap-4 lg:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={itemVariants}>
          <Badge
            text={t('academicHero.badge')}
            icon="/assets/images/icons/acadmic-elementary.svg"
            iconLable={t('academicHero.badgeIconLabel')}
            className="bg-brand-sky/10 text-app-text-link-blue border border-[rgba(43,140,238,0.2)] px-3 py-1.5 text-[14px]"
          />
        </motion.div>

        <motion.div
          className="flex flex-col items-center justify-center gap-1.25 lg:gap-6"
          variants={itemVariants}
        >
          <PageTitle
            title={t('academicHero.title')}
            highlight={t('academicHero.highlight')}
            className="text-center text-[30px] md:text-[36px] lg:text-[60px]"
          />

          <PageDescrption
            text={t('academicHero.description')}
            className="max-w-175 text-center"
          />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex w-full items-center justify-center"
        >
          <ButtonLink
            to="/register-student"
            label={t('academicHero.button')}
            variant="thired"
          />
        </motion.div>
      </motion.div>

      <div className="bg-brand-sky/5 absolute -top-75 left-1/2 z-0 h-150 w-250 -translate-x-1/2 rounded-[9999px] blur-[32px]" />
      <div className="bg-brand-orange/5 absolute -bottom-33.25 -left-2 z-0 h-100 w-100 rounded-[9999px] blur-[32px]" />
    </section>
  );
}

export default AcademicHeroSection;
