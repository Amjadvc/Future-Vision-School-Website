import { useLanguage } from '@/i18n/useLanguage';

function TrustSection() {
  const { t } = useLanguage();
  return (
    <div className="border-app-border-soft flex w-full items-center justify-center gap-4 border-t pt-6 sm:flex-row sm:items-center md:w-auto md:items-start md:gap-6">
      <div className="flex items-center -space-x-3">
        <img
          src="/assets/images/avatars/nicolas-trevino.png"
          alt={t('hero.avatarAlt1')}
          className="bg-app-surface-peach-soft border-app-surface-white h-10 w-10 rounded-full border-2"
        />
        <img
          src="/assets/images/avatars/olly-schroeder.png"
          alt={t('hero.avatarAlt2')}
          className="bg-app-surface-peach border-app-surface-white h-10 w-10 rounded-full border-2"
        />
        <img
          src="/assets/images/avatars/rene-wells.png"
          alt={t('hero.avatarAlt3')}
          className="bg-app-decorative-brown border-app-surface-white h-10 w-10 rounded-full border-2"
        />
        <span className="bg-app-text-link-active border-app-surface-white flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold text-white">
          +2K
        </span>
      </div>

      <div className="space-y-1">
        <span className="text-app-text-main text-sm font-bold">
          {t('hero.trustTitle')}
        </span>
        <div className="flex items-center" aria-label="5 star rating">
          {[...Array(5)].map((_, i) => (
            <img
              key={i}
              src="/assets/images/star.png"
              alt={t('hero.starAlt')}
              className="h-4 w-4"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TrustSection;
