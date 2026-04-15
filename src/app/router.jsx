import { createBrowserRouter } from 'react-router-dom';
import { lazy } from 'react';
import MainLayout from '@/components/layout/MainLayout';

import Home from '@/pages/Home';
const About = lazy(() => import('@/pages/About'));
const StudentRegister = lazy(() => import('@/pages/StudentRegister'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const Contact = lazy(() => import('@/pages/Contact'));
const AcademicPrograms = lazy(() => import('@/pages/AcademicPrograms'));
const ElementaryRequiredDocuments = lazy(
  () => import('@/pages/ElementaryRequiredDocuments'),
);
const KGRequiredDocuments = lazy(() => import('@/pages/KGRequiredDocuments'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'academic-programs', element: <AcademicPrograms /> },
      { path: 'register-student', element: <StudentRegister /> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'contact', element: <Contact /> },
      { path: 'required-documents/kg', element: <KGRequiredDocuments /> },
      {
        path: 'required-documents/elementary',
        element: <ElementaryRequiredDocuments />,
      },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default router;
