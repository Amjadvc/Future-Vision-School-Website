import SectionHeader from '../ui/SectionHeader';
import ProgramCard from '../ui/ProgramCard';
import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/useLanguage';
import { getAcademicPrograms } from '@/data/academicProgramsData';

function AcademicProgramsSection() {
  const { t } = useLanguage();

  const programs = getAcademicPrograms(t);

  return (
    <section className="hero bg-app-page-gradient relative overflow-hidden px-4 pt-15 pb-15 lg:px-10 lg:pt-20 lg:pb-20">
      <div className="relative z-10 container mx-auto flex flex-col items-center justify-center gap-4 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SectionHeader
            subtitle={t('academicPrograms.subtitle')}
            title={t('academicPrograms.title')}
            description={t('academicPrograms.description')}
            align="center"
            variant="secondary"
            titleStyle="max-w-[450px]"
            descriptionStyle="max-w-2xl pt-2"
            className="items-center pb-6 lg:pb-10"
          />
        </motion.div>

        <motion.div
          className="grid gap-12 md:grid-cols-2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {programs.map((program) => (
            <div key={program.key}>
              <ProgramCard program={program} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default AcademicProgramsSection;
