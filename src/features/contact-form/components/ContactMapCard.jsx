import { MapPin } from 'lucide-react';

function ContactMapCard() {
  return (
    <div className="bg-app-surface-white relative h-full overflow-hidden rounded-[32px] shadow-[0_20px_25px_-5px_rgba(15,23,42,0.15)]">
      <div className="bg-app-surface-white relative h-70 w-full p-0.5 sm:h-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2263.5870159024767!2d36.27366419448315!3d33.50469893037385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1518e1005eaa110f%3A0xf57a927322ed1e08!2zRGlnaXQt2K_Zitis2Ko!5e0!3m2!1sar!2sro!4v1774179753121!5m2!1sar!2sro"
          className="h-full w-full rounded-[32px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/10 dark:bg-black/20" />

        <div className="pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2">
          <div className="bg-brand-blue/15 flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-sm">
            <div className="bg-brand-blue flex h-8 w-8 items-center justify-center rounded-full text-white shadow-lg">
              <MapPin className="h-4 w-4" strokeWidth={2.2} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactMapCard;
