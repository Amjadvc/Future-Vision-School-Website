import Logo from '../ui/Logo';
import Navbar from './Navbar';
import HamburgerButton from '../ui/HamburgerButton';
import LanguageToggle from '../ui/LanguageToggle';
import useMobileMenu from '@/hooks/useMobileMenu';
import DarkModeToggle from '../ui/DarkModeToggle';

function Header() {
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } =
    useMobileMenu();

  return (
    <header
      className={`bg-app-surface-white relative z-50 ${
        isMobileMenuOpen ? '' : 'shadow-sm'
      } lg:shadow-sm`}
    >
      <div className="mx-auto flex w-full items-center justify-between px-4 py-4 lg:px-10 2xl:container">
        <Logo />

        <div className="hidden flex-1 items-center justify-center lg:flex">
          <Navbar isMobileMenuOpen={true} closeMobileMenu={closeMobileMenu} />
        </div>

        <div className="hidden gap-4 lg:flex lg:items-center">
          <DarkModeToggle />
          <LanguageToggle />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <DarkModeToggle />
          <LanguageToggle />
          <HamburgerButton
            onClick={toggleMobileMenu}
            isMobileMenuOpen={isMobileMenuOpen}
          />
        </div>
      </div>

      <div className="lg:hidden">
        <Navbar
          isMobileMenuOpen={isMobileMenuOpen}
          closeMobileMenu={closeMobileMenu}
        />
      </div>
    </header>
  );
}

export default Header;
