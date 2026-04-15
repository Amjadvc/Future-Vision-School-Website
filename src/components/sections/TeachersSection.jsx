import SectionHeader from '../ui/SectionHeader';
import TeacherCard from '../ui/TeacherCard';
import { useLanguage } from '@/i18n/useLanguage';
import { getTeachers } from '@/data/teachersData';

function TeachersSection() {
  const { t } = useLanguage();

  const teachers = getTeachers(t);

  return (
    <section className="bg-app-surface-white relative overflow-hidden px-4 pt-15 pb-15 lg:px-10 lg:pt-20 lg:pb-20">
      <div className="relative container mx-auto">
        <SectionHeader
          subtitle={t('teachersSection.subtitle')}
          title={t('teachersSection.title')}
          align="left"
          variant="primary"
        />

        <div className="grid gap-6 pt-12 sm:grid-cols-2 xl:grid-cols-4">
          {teachers.map((teacher, index) => (
            <TeacherCard key={teacher.key} teacher={teacher} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeachersSection;
