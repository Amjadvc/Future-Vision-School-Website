import NavigationItem from '../ui/NavigationItem';

const navigationItems = [
  { path: '/', key: 'header.home' },
  { path: '/about', key: 'header.about' },
  { path: '/academic-programs', key: 'header.academicPrograms' },
  { path: '/register-student', key: 'header.studentRegister' },
  { path: '/gallery', key: 'header.gallery' },
  { path: '/contact', key: 'header.contact' },
];

function Navbar({ isMobileMenuOpen, closeMobileMenu }) {
  return (
    <nav
      className={`absolute top-full right-0 left-0 z-40 overflow-hidden transition-all duration-300 ease-in-out lg:relative lg:top-auto lg:right-auto lg:left-auto lg:overflow-visible lg:transition-none ${
        isMobileMenuOpen
          ? 'max-h-96 shadow-sm lg:max-h-none lg:shadow-none'
          : 'max-h-0 lg:max-h-none'
      }`}
    >
      <div className="bg-app-surface-white border-app-border-soft border-t lg:border-0">
        <div className="container px-4 py-4 lg:px-0 lg:py-0">
          <ul className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-center lg:gap-4 xl:gap-6">
            {navigationItems.map((item) => (
              <NavigationItem
                key={item.path}
                item={item}
                closeMobileMenu={closeMobileMenu}
              />
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
