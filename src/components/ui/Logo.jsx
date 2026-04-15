import { useLanguage } from '@/i18n/useLanguage';
import { Link } from 'react-router-dom';

function Logo() {
  const { language } = useLanguage();
  const logoSrc =
    language === 'ar'
      ? '/assets/images/logos/logo-ar.png'
      : '/assets/images/logos/logo-en.png';

  return (
    <Link to="/">
      <div className="logo hidden max-w-28.75 items-center justify-center md:flex">
        <img
          src={logoSrc}
          alt="logo"
          width="175"
          height="68"
          loading="eager"
          decoding="async"
          className="w-full"
        />
      </div>
      <div className="logo flex max-w-11.25 items-center justify-center md:hidden">
        <img
          src="/assets/images/logos/logo.png"
          alt="logo"
          width="80"
          height="80"
          loading="eager"
          decoding="async"
          className="w-full"
        />
      </div>
    </Link>
  );
}

export default Logo;
