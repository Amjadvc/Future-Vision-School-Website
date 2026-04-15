import { motion } from 'framer-motion';

function Badge({
  text = '',
  icon = '',
  className = '',
  iconLable = 'icon',
  variant = 'default',
  showDot = false,
  children,
}) {
  const isPrimary = variant === 'primary';

  return (
    <motion.div
      className={isPrimary ? 'inline-block rounded-full p-[1.5px]' : ''}
      {...(isPrimary
        ? {
            animate: {
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            },
            transition: {
              backgroundPosition: {
                duration: 6,
                repeat: Infinity,
                ease: 'linear',
              },
            },
            style: {
              backgroundImage:
                'linear-gradient(120deg, #FF8C00, #FFD700, #FF8C00, #3B82F6, #FF8C00)',
              backgroundSize: '200% 200%',
            },
          }
        : {
            animate: {
              y: [0, -4, 0],
            },
            transition: {
              y: {
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            },
          })}
    >
      <div
        className={`Admissions flex w-fit items-center gap-2 rounded-full px-3 py-1 ${
          isPrimary ? 'backdrop-blur' : ''
        } ${className}`}
        style={
          isPrimary
            ? {
                backgroundColor:
                  'color-mix(in srgb, var(--app-surface-white) 90%, transparent)',
              }
            : undefined
        }
      >
        {icon && <img src={icon} alt={iconLable} className="h-4 w-4" />}

        {showDot && (
          <motion.span
            className="bg-brand-orange block h-2 w-2 rounded-full"
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}

        {children}

        <p className="font-bold">{text}</p>
      </div>
    </motion.div>
  );
}

export default Badge;
