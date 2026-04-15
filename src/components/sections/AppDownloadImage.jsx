import { motion } from 'framer-motion';
import {
  FaHome as Home,
  FaCalendarAlt as Calendar,
  FaBell as Bell,
  FaUser as User,
  FaUserSlash as UserX,
  FaCalculator as Calculator,
} from 'react-icons/fa';
import { useLanguage } from '../../i18n/useLanguage';

const phoneFloat = {
  animate: {
    y: [-10, 10, -10],
    rotate: [0, 2, 0, -2, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const cardFloat = (delay) => ({
  animate: {
    y: [0, -5, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    },
  },
});

const AppDownloadImage = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <motion.div
      className="relative mt-8 flex w-full items-center justify-center lg:mt-0 lg:w-1/2"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
    >
      <motion.div
        className="absolute -bottom-8 left-1/2 h-8 w-64 -translate-x-1/2 rounded-full bg-black/20 blur-2xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div variants={phoneFloat} animate="animate" className="relative">
        <div className="relative h-150 w-75 rounded-[3rem] border-8 border-slate-800 bg-slate-800 shadow-2xl">
          <div className="absolute top-0 left-1/2 z-20 h-7 w-32 -translate-x-1/2 rounded-b-2xl bg-slate-800"></div>

          <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] bg-linear-to-b from-blue-500 to-blue-600">
            <div className="absolute top-0 right-0 left-0 z-10 flex items-center justify-between px-6 py-3">
              <span className="text-xs font-medium text-white">9:41</span>
              <div className="flex items-center gap-1">
                <div className="h-3 w-4 rounded-sm bg-white/80"></div>
                <div className="h-3 w-4 rounded-sm bg-white/80"></div>
                <div className="h-3 w-6 rounded-sm bg-white"></div>
              </div>
            </div>

            <div className="h-full overflow-y-auto px-5 pt-16 pb-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className={`mb-6 ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <h3 className="text-2xl font-bold text-white">
                  {t('appDownload.phone.greeting')}
                </h3>
                <p className="text-blue-100">
                  {t('appDownload.phone.studentInfo')}
                </p>
              </motion.div>

              <div className="space-y-4">
                <motion.div
                  {...cardFloat(0)}
                  animate="animate"
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 }}
                  className={`rounded-2xl bg-amber-50 p-4 shadow-lg ${
                    isRTL ? 'text-right' : 'text-left'
                  }`}
                >
                  <p className="mb-1 text-xs font-bold tracking-wide text-amber-600 uppercase">
                    {t('appDownload.phone.upcomingEvent')}
                  </p>
                  <h4 className="mb-1 text-lg font-bold text-slate-800">
                    {t('appDownload.phone.eventTitle')}
                  </h4>
                  <p className="text-sm text-slate-600">
                    {t('appDownload.phone.eventTime')}
                  </p>
                </motion.div>

                <motion.div
                  {...cardFloat(0.5)}
                  animate="animate"
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 }}
                  className={`flex items-center gap-3.5 rounded-2xl bg-slate-50 p-4 shadow-lg ${
                    isRTL
                      ? 'flex-row-reverse justify-end text-right'
                      : 'justify-between text-left'
                  }`}
                >
                  <div>
                    <p className="mb-1 text-xs font-bold tracking-wide text-slate-500 uppercase">
                      {t('appDownload.phone.currentClass')}
                    </p>
                    <h4 className="text-base font-bold text-slate-800">
                      {t('appDownload.phone.className')}
                    </h4>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                    <Calculator className="h-6 w-6 text-blue-600" />
                  </div>
                </motion.div>

                <motion.div
                  {...cardFloat(1)}
                  animate="animate"
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                  className={`flex items-center gap-3.5 rounded-2xl border border-red-100 bg-red-50 p-4 shadow-lg ${
                    isRTL
                      ? 'flex-row-reverse justify-end text-right'
                      : 'justify-between text-left'
                  }`}
                >
                  <div>
                    <p className="mb-1 text-xs font-bold tracking-wide text-red-500 uppercase">
                      {t('appDownload.phone.attendanceStatus')}
                    </p>
                    <h4 className="text-base font-bold text-slate-800">
                      {t('appDownload.phone.statusText')}
                    </h4>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100">
                    <UserX className="h-6 w-6 text-red-600" />
                  </div>
                </motion.div>
              </div>
            </div>

            <div
              className={`absolute right-0 bottom-0 left-0 flex items-center justify-around border-t border-slate-200 bg-white px-4 py-4 ${
                isRTL ? 'flex-row-reverse' : ''
              }`}
            >
              {[Home, Calendar, Bell, User].map((Icon, i) => (
                <motion.span
                  key={i}
                  whileTap={{ scale: 0.9 }}
                  className={`flex flex-col items-center gap-1 ${
                    i === 0 ? 'text-blue-500' : 'text-slate-400'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className={`absolute top-20 h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-sm ${
            isRTL ? '-left-4' : '-right-4'
          }`}
          animate={{ rotate: [0, 10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  );
};

export default AppDownloadImage;
