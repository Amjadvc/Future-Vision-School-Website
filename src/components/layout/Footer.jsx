import { FooterLogo } from '../sections/footer/FooterLogo';
import { FooterQuickLinks } from '../sections/footer/FooterQuickLinks';
import { FooterContact } from '../sections/footer/FooterContact';
import { SocialLinks } from '../sections/footer/SocialLinks';
import { FooterBottom } from '../sections/footer/FooterBottom';

export default function Footer() {
  return (
    <footer className="border-app-border-soft bg-app-surface-white text-app-text-body border-t-4 px-4 lg:px-10">
      <div className="container mx-auto pt-16 pb-8">
        <div className="grid gap-12 pb-10 md:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-[25rem_1fr_repeat(2,minmax(0,1.5fr))]">
          <div>
            <FooterLogo />
          </div>

          <div>
            <FooterQuickLinks />
          </div>

          <div>
            <FooterContact />
          </div>

          <div>
            <SocialLinks />
          </div>
        </div>

        <FooterBottom />
      </div>
    </footer>
  );
}
