import AcademicHeroSection from '../components/sections/AcademicHeroSection';
import AcademicProgramsSection from '../components/sections/AcademicProgramsSection';
import TeachersSection from '../components/sections/TeachersSection';
import CommunitySection from '../components/sections/CommunitySection';

function AcademicPrograms() {
  return (
    <main className="bg-app-surface-white flex flex-col justify-center">
      <AcademicHeroSection />
      <AcademicProgramsSection />
      <TeachersSection />
      <CommunitySection />
    </main>
  );
}

export default AcademicPrograms;
