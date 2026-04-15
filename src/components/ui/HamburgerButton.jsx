function HamburgerButton({ onClick, isMobileMenuOpen }) {
  return (
    <button
      onClick={onClick}
      className="flex h-8 w-8 cursor-pointer flex-col items-center justify-center gap-1 lg:hidden"
      aria-label="Toggle mobile menu"
    >
      <span
        className={`bg-brand-slate block h-0.5 w-6 transition-all duration-300 ${isMobileMenuOpen ? 'translate-y-1.5 rotate-45' : ''}`}
      ></span>
      <span
        className={`bg-brand-slate block h-0.5 w-6 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}
      ></span>
      <span
        className={`bg-brand-slate block h-0.5 w-6 transition-all duration-300 ${isMobileMenuOpen ? '-translate-y-1.5 -rotate-45' : ''}`}
      ></span>
    </button>
  );
}

export default HamburgerButton;
