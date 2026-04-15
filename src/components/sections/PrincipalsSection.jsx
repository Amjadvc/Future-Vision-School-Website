import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import TeacherCard from '../ui/TeacherCard';
import { useLanguage } from '@/i18n/useLanguage';
import { getPrincipals } from '@/data/principalsData';

function PrincipalsSection() {
  const { t } = useLanguage();

  const principals = getPrincipals(t);

  return (
    <motion.section
      className="bg-app-surface-white relative overflow-hidden px-4 pt-15 pb-15 lg:px-10 lg:pt-20 lg:pb-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="relative container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SectionHeader
            subtitle={t('principalsSection.subtitle')}
            title={t('principalsSection.title')}
            align={'left'}
            variant="primary"
          />
        </motion.div>

        <motion.div
          className="grid gap-6 pt-12 sm:grid-cols-2 xl:grid-cols-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {principals.map((principal, index) => (
            <TeacherCard
              key={principal.key}
              teacher={principal}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default PrincipalsSection;
