import StudentRegistrationForm from '@/features/student-registration/components/StudentRegistrationForm';
import StudentRegisterHeader from '../components/sections/StudentRegisterHeader';

function StudentRegister() {
  return (
    <main className="bg-app-page-gradient relative flex flex-col justify-center overflow-hidden">
      <StudentRegisterHeader />
      <StudentRegistrationForm />
      <div className="shape bg-brand-sky/5 absolute -top-75 -right-50 z-0 h-150 w-150 rounded-full blur-[32px]"></div>
    </main>
  );
}

export default StudentRegister;
