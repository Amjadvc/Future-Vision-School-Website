import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';

function NavigationItem({ item, closeMobileMenu }) {
  const { t, language } = useLanguage();

  return (
    <li>
      <NavLink
        to={item.path}
        onClick={closeMobileMenu}
        className={({ isActive }) =>
          `relative block px-2 py-2 text-[15px] font-semibold transition-all duration-300 ease-out hover:text-blue-600 lg:text-[16px] xl:text-[17px] ${
            isActive ? 'text-app-text-link-active' : 'text-app-text-body'
          } ${language === 'ar' ? 'text-right' : 'text-left'}`
        }
      >
        {t(item.key)}
      </NavLink>
    </li>
  );
}

export default NavigationItem;
