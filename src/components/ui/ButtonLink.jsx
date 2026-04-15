import { Link } from 'react-router-dom';

function ButtonLink({
  to,
  label,
  variant = 'primary',
  icon,
  className = '',
  ...props
}) {
  const baseClasses =
    'flex md:w-fit w-[90%] items-center justify-center rounded-full  text-[16px] font-bold transition-colors cursor-pointer';

  const variants = {
    primary:
      'bg-app-text-link-active text-white hover:bg-app-brand-primary-hover px-4.25 py-2.5',
    secondary:
      'border border-app-border-soft bg-app-surface-white text-app-text-main hover:bg-app-surface-hover px-4.25 py-2.5',
    thired: 'bg-brand-sky text-white hover:bg-app-brand-sky-hover px-8 py-3',
    forth:
      'bg-app-surface-white text-brand-sky font-bold px-8 py-[12px] lg:py-[14px] dark:text-white',
  };

  const iconGap = icon ? 'gap-2' : '';
  const buttonClasses = `${baseClasses} ${variants[variant]} ${iconGap} ${className}`;

  // If no 'to' prop, render as a regular button
  if (!to || to === '#') {
    return (
      <button className={buttonClasses} {...props}>
        {icon && <img src={icon} alt="" className="h-4 w-4" />}
        <span>{label}</span>
      </button>
    );
  }

  // Otherwise, render as a Link
  return (
    <Link to={to} className={buttonClasses} {...props}>
      {icon && <img src={icon} alt="" className="h-4 w-4" />}
      <span>{label}</span>
    </Link>
  );
}

export default ButtonLink;
