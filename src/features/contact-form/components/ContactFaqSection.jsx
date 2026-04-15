import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CircleHelp } from 'lucide-react';
import { useLanguage } from '@/i18n/useLanguage';

const FAQ_ITEMS = [
  { id: 'school-hours' },
  { id: 'registration' },
  { id: 'transportation' },
  { id: 'activities' },
  { id: 'progress' },
  { id: 'admission' },
];

function FaqCard({ item }) {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <AccordionItem
      value={item.id}
      className="border-app-border-soft bg-app-surface-white hover:border-app-border-soft-hover w-full overflow-hidden rounded-[28px] border px-5 shadow-none transition sm:px-6"
    >
      <AccordionTrigger
        className={`[&>svg]:text-brand-blue! flex w-full cursor-pointer items-center gap-6 py-5 hover:no-underline [&>svg]:mt-0 [&>svg]:h-5 [&>svg]:w-5 [&>svg]:shrink-0 ${
          isRTL ? 'text-right' : 'text-left'
        }`}
      >
        <div className="flex w-full items-center gap-3">
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
            <CircleHelp
              className="text-brand-orange h-5 w-5"
              strokeWidth={1.8}
            />
          </div>

          <span className="text-app-text-main flex-1 text-[18px] font-bold">
            {t(`faq.items.${item.id}.question`)}
          </span>
        </div>
      </AccordionTrigger>

      <AccordionContent className="text-app-text-body pb-5 text-[14px] leading-7">
        {t(`faq.items.${item.id}.answer`)}
      </AccordionContent>
    </AccordionItem>
  );
}

function ContactFaqSection() {
  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        <Accordion type="single" collapsible className="space-y-5">
          {FAQ_ITEMS.filter((_, index) => index % 2 === 0).map((item) => (
            <FaqCard key={item.id} item={item} />
          ))}
        </Accordion>

        <Accordion type="single" collapsible className="space-y-5">
          {FAQ_ITEMS.filter((_, index) => index % 2 !== 0).map((item) => (
            <FaqCard key={item.id} item={item} />
          ))}
        </Accordion>
      </div>
    </div>
  );
}

export default ContactFaqSection;
