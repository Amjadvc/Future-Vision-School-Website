import { memo } from 'react';
import { motion } from 'framer-motion';

function ServiceCard({ service, index, visibleCards, isRTL, overlayClass }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group bg-app-surface-white ring-app-border-soft h-100 overflow-hidden rounded-[2rem] shadow-[0px_1px_10px_-2px_rgba(16,42,67,0.16)] ring-1 transition-shadow duration-300 sm:h-auto"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading={index < visibleCards ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={index === 0 ? 'high' : 'auto'}
        />

        <div className={`absolute inset-0 ${overlayClass}`} />
        <div className="absolute inset-0 bg-linear-to-t from-black/45 via-black/10 to-transparent" />

        {service.icon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.2,
              delay: 0.08 + index * 0.04,
            }}
            className={`absolute top-5 ${
              isRTL ? 'right-5' : 'left-5'
            } flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg backdrop-blur-sm ${
              service.iconColor || 'bg-(--app-surface-white)/80'
            }`}
          >
            <img
              src={service.icon}
              alt={service.key}
              className={`${
                service.key === 'wellbeing' ? 'h-8 w-8' : 'h-7 w-7'
              } object-contain`}
            />
          </motion.div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-app-text-main mb-3 text-[20px] font-bold">
          {service.title}
        </h3>
        <p className="text-app-text-muted text-[15px] leading-relaxed">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

export default memo(ServiceCard);
