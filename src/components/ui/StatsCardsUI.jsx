import { useLanguage } from '@/i18n/useLanguage';
import { useEffect, useRef, useState } from 'react';

function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let timer;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;

          let start = 0;
          const end = target;
          const increment = end / (duration / 16);

          timer = setInterval(() => {
            start += increment;

            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [target, duration]);

  return [count, ref];
}

function StatCard({ item }) {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [count, ref] = useCountUp(item.value);

  const formatter = new Intl.NumberFormat(isRTL ? 'ar-EG' : 'en-US');
  const formattedCount = formatter.format(count);
  const formattedOne = formatter.format(1);

  let displayValue = formattedCount;

  if (item.key === 'totalStudents') {
    displayValue = `${formattedCount}+`;
  }

  if (item.key === 'collegeRate') {
    displayValue = isRTL ? `%${formattedCount}` : `${formattedCount}%`;
  }

  if (item.key === 'studentRatio') {
    displayValue = isRTL
      ? `${formattedOne}:${formattedCount}`
      : `${formattedCount}:1`;
  }

  return (
    <div
      ref={ref}
      className="bg-app-surface-muted rounded-[28px] px-4 py-8 text-center shadow-sm lg:rounded-[32px] lg:p-6"
    >
      <div
        className={`text-[24px] leading-none font-extrabold ${item.color} lg:text-4xl`}
      >
        <span dir="ltr" className="inline-block">
          {displayValue}
        </span>
      </div>

      <p className="text-app-text-faded mt-2 text-[13px] font-semibold lg:mt-3 lg:text-[14px]">
        {item.label}
      </p>
    </div>
  );
}

export default function StatsCardsUI() {
  const { t } = useLanguage();

  const stats = [
    {
      key: 'foundedYear',
      value: 1995,
      label: t('aboutHero.stats.items.foundedYear.label'),
      color: 'text-blue-500',
    },
    {
      key: 'totalStudents',
      value: 1200,
      label: t('aboutHero.stats.items.totalStudents.label'),
      color: 'text-orange-500',
    },
    {
      key: 'collegeRate',
      value: 98,
      label: t('aboutHero.stats.items.collegeRate.label'),
      color: 'text-blue-500',
    },
    {
      key: 'studentRatio',
      value: 15,
      label: t('aboutHero.stats.items.studentRatio.label'),
      color: 'text-orange-500',
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl pt-5 sm:pt-0">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.key} item={item} />
        ))}
      </div>
    </div>
  );
}
