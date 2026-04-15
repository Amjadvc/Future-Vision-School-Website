import clsx from 'clsx';
import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/useLanguage';
import { getLegacyRows } from '@/data/legacyData';

function LegacyContentCard({ item, mobile = false, isRTL = false }) {
  const isBlue = item.color === 'blue';
  const isLeftAccent = item.accent === 'left';

  const shouldOffsetStart = isRTL ? !isLeftAccent : isLeftAccent;

  const initialX = mobile ? (isRTL ? 20 : -20) : shouldOffsetStart ? -30 : 30;

  return (
    <motion.div
      className={clsx(
        'bg-app-surface-white relative overflow-hidden shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]',
        mobile
          ? 'rounded-b-[24px] px-4 py-4'
          : 'rounded-[40px] px-5 py-5 lg:px-6 lg:py-6',
        !mobile &&
          (shouldOffsetStart
            ? isRTL
              ? 'lg:right-8.5'
              : 'lg:left-8.5'
            : isRTL
              ? 'lg:left-8.5'
              : 'lg:right-8.5'),
      )}
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div
        className={clsx(
          'absolute top-0 bottom-0 lg:w-2',
          mobile
            ? isRTL
              ? 'right-0 w-0.75'
              : 'left-0 w-0.75'
            : isLeftAccent
              ? 'left-0'
              : 'right-0 w-1.5',
          isBlue ? 'bg-brand-sky' : 'bg-brand-orange',
        )}
      />

      <div
        className={clsx(
          'relative leading-none font-bold',
          mobile ? 'text-[18px]' : 'text-[24px]',
          isBlue ? 'text-brand-sky' : 'text-brand-orange',
        )}
      >
        {item.year}
      </div>

      <h3
        className={clsx(
          'text-app-text-main relative mt-2 leading-tight font-bold',
          mobile ? 'text-[15px]' : 'text-[18px] lg:text-[20px]',
          isRTL ? 'text-right' : 'text-left',
        )}
      >
        {item.title}
      </h3>

      <p
        className={clsx(
          'text-app-text-body relative mt-2',
          mobile ? 'text-[11px] leading-5' : 'text-[16px] leading-6',
          isRTL ? 'text-right' : 'text-left',
        )}
      >
        {item.description}
      </p>
    </motion.div>
  );
}

function LegacyImageCard({ item, mobile = false }) {
  return (
    <motion.div
      className={clsx(
        'relative overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.08)]',
        mobile ? 'h-50 rounded-t-[24px]' : 'h-40 rounded-[28px] lg:h-64',
      )}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: 0.3 }}
    >
      <img
        src={item.image}
        alt={item.alt}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(43,140,238,0.35)_0%,rgba(255,140,0,0.35)_100%)]" />
    </motion.div>
  );
}

function LegacyCard({ item, mobile = false, isRTL = false }) {
  if (item.type === 'image') {
    return <LegacyImageCard item={item} mobile={mobile} />;
  }

  return <LegacyContentCard item={item} mobile={mobile} isRTL={isRTL} />;
}

function TimelineMarker({ color = 'blue', mobile = false }) {
  const markerClass =
    color === 'blue'
      ? 'border-brand-sky text-brand-sky'
      : 'border-brand-orange text-brand-orange';

  return (
    <motion.div
      className="relative z-10 flex items-center justify-center"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div
        className={clsx(
          'bg-app-surface-white absolute flex items-center justify-center rounded-full border-[3px] border-transparent',
          mobile ? 'h-6 w-6' : 'h-8 w-8 lg:h-9 lg:w-9',
        )}
      >
        <div
          className={clsx(
            'bg-app-surface-white flex items-center justify-center rounded-full border-[3px]',
            markerClass,
            'h-full w-full',
          )}
        >
          <div
            className={clsx(
              'rounded-full bg-current',
              mobile ? 'h-1.5 w-1.5' : 'h-2.5 w-2.5',
            )}
          />
        </div>
      </div>
    </motion.div>
  );
}

function getMobileRowItems(row) {
  const imageItem = row.left.type === 'image' ? row.left : row.right;
  const contentItem = row.left.type === 'content' ? row.left : row.right;

  return { imageItem, contentItem };
}

function LegacyTimeline() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const legacyRows = getLegacyRows(t);

  return (
    <div className="relative mx-auto w-full">
      {/* mobile */}

      <div className="relative lg:hidden">
        <div
          className={clsx(
            'absolute top-0 bottom-0 w-0.75 bg-[linear-gradient(180deg,#2B8CEE_0%,#FF8C00_50%,#2B8CEE_100%)]',
            isRTL ? 'right-2.75' : 'left-2.75',
          )}
        />

        <div className="flex flex-col gap-5">
          {legacyRows.map((row, index) => {
            const { imageItem, contentItem } = getMobileRowItems(row);

            return (
              <motion.div
                key={row.id}
                className={clsx('relative flex flex-row items-start gap-3')}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="relative flex w-5.5 shrink-0 justify-center pt-3">
                  <TimelineMarker color={row.markerColor} mobile />
                </div>

                <div className="min-w-0 flex-1 overflow-hidden rounded-[24px]">
                  <LegacyImageCard item={imageItem} mobile />
                  <LegacyContentCard item={contentItem} mobile isRTL={isRTL} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* desktop */}
      <div className="relative hidden lg:block">
        <div className="absolute top-0 bottom-0 left-1/2 w-0.75 -translate-x-1/2 bg-[linear-gradient(180deg,#2B8CEE_0%,#FF8C00_50%,#2B8CEE_100%)]" />

        <div className="flex flex-col gap-12.5">
          {legacyRows.map((row, index) => {
            const startItem = isRTL ? row.right : row.left;
            const endItem = isRTL ? row.left : row.right;

            return (
              <motion.div
                key={row.id}
                className="relative grid grid-cols-[minmax(0,1fr)_50px_minmax(0,1fr)] items-center gap-3"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
              >
                <div>
                  <LegacyCard item={startItem} isRTL={isRTL} />
                </div>

                <div className="relative flex h-full items-center justify-center">
                  <TimelineMarker color={row.markerColor} />
                </div>

                <div>
                  <LegacyCard item={endItem} isRTL={isRTL} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default LegacyTimeline;
