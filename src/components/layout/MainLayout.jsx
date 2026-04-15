import { Outlet, useLocation } from 'react-router-dom';
import { Suspense } from 'react';
import Footer from './Footer';
import Header from './Header';
import ScrollToTop from './ScrollToTop';
import SpinnerFullPage from '../ui/SpinnerFullPage';

function MainLayout() {
  //for unmounting
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <Header />
      <Suspense key={location.pathname} fallback={<SpinnerFullPage />}>
        <Outlet />
      </Suspense>
      <Footer />
    </>
  );
}

export default MainLayout;
