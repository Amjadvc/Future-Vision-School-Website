import { useLanguage } from '../../i18n/useLanguage';

const variants = [
  {
    name: 'primary',
    subtitleColor:
      'text-[var(--color-brand-sky)] dark:text-[var(--app-text-link-blue)]',
    titleColor: 'text-[var(--app-text-main)]',
    descriptionColor: 'text-[var(--app-text-body)]',
  },
  {
    name: 'secondary',
    subtitleColor:
      'text-[var(--color-brand-orange)] dark:text-[var(--color-brand-orange)]',
    titleColor: 'text-[var(--app-text-main)]',
    descriptionColor: 'text-[var(--app-text-body)]',
  },
  {
    name: 'tertiary',
    subtitleColor: 'text-white',
    titleColor: 'text-white',
    descriptionColor: 'text-[var(--app-text-on-dark-soft)]',
  },
];

export default function SectionHeader({
  subtitle = '',
  title,
  description = '',
  align = 'center',
  variant = 'primary',
  className = '',
  titleStyle = '',
  descriptionStyle = '',
}) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const currentVariant =
    variants.find((v) => v.name === variant) || variants[0];

  const { subtitleColor, titleColor, descriptionColor } = currentVariant;

  const alignmentClass =
    align === 'left'
      ? `text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'}`
      : 'text-center';

  return (
    <div className={`flex flex-col justify-center gap-2 ${className}`}>
      {subtitle && (
        <h2
          className={`sec-sup-title text-[12px] font-bold tracking-[0.7px] uppercase md:text-[14px] ${subtitleColor} ${alignmentClass}`}
        >
          {subtitle}
        </h2>
      )}

      {title && (
        <h2
          className={`sec-title text-[30px] leading-none font-bold md:text-[36px] ${titleColor} ${alignmentClass} ${titleStyle}`}
        >
          {title}
        </h2>
      )}

      {description && (
        <p
          className={`text-[15px] md:text-[18px] ${descriptionColor} ${alignmentClass} ${descriptionStyle}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
