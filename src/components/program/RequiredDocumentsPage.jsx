import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/useLanguage';

function RequiredDocumentsPage({ data }) {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <main className="bg-app-page-background min-h-screen px-4 py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <Link
            to="/academic-programs"
            className="text-app-text-muted hover:text-app-text-main inline-flex items-center gap-2 text-sm font-semibold transition"
          >
            <span aria-hidden="true" className={isRTL ? 'rotate-180' : ''}>
              ←
            </span>
            {t('requiredDocumentsPage.backLink')}
          </Link>
        </div>

        <motion.section
          className="border-app-border-soft bg-app-surface-white overflow-hidden rounded-4xl border shadow-[0_12px_30px_rgba(16,42,67,0.08)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.28)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="relative overflow-hidden px-4 py-10 md:px-10 lg:px-12 lg:py-12"
            style={{
              background: `linear-gradient(135deg, ${data.color} 0%, var(--color-brand-navy) 100%)`,
            }}
          >
            <div className="relative z-10 max-w-3xl">
              <span
                className="mb-4 inline-flex rounded-full px-4 py-1 text-xs font-bold tracking-[0.5px] text-white"
                style={{ backgroundColor: 'rgba(255,255,255,0.18)' }}
              >
                {data.badge}
              </span>

              <h1 className="text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
                {data.title}
              </h1>

              <p className="mt-3 text-lg font-semibold text-white/90 md:text-xl">
                {data.subtitle}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 md:text-base">
                {data.description}
              </p>
            </div>

            <div className="absolute top-0 right-0 h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_35%)]" />
          </div>

          <div className="grid gap-8 px-2 py-8 md:px-10 lg:grid-cols-[1.6fr_0.9fr] lg:px-12 lg:py-10">
            <section>
              <div className="mb-5">
                <h2 className="text-app-text-main text-2xl font-extrabold">
                  {t('requiredDocumentsPage.checklistTitle')}
                </h2>
                <p className="text-app-text-muted mt-2 text-[15px]">
                  {t('requiredDocumentsPage.checklistDescription')}
                </p>
              </div>

              <motion.ul
                className="space-y-4"
                initial="hidden"
                animate="visible"
                transition={{ staggerChildren: 0.1 }}
              >
                {data.documents.map((item, index) => (
                  <motion.li
                    key={index}
                    className="bg-app-page-background border-app-border-soft flex items-start gap-4 rounded-2xl border px-4 py-4"
                    variants={{
                      hidden: { opacity: 0, x: isRTL ? 20 : -20 },
                      visible: { opacity: 1, x: 0 },
                    }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{ backgroundColor: data.color }}
                    >
                      {index + 1}
                    </span>

                    <p className="text-app-text-body text-[15px] leading-7">
                      {item}
                    </p>
                  </motion.li>
                ))}
              </motion.ul>
            </section>

            <motion.aside
              className="space-y-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div
                className="border-app-border-soft bg-app-surface-white rounded-3xl border px-4 py-6 shadow-[0_8px_24px_rgba(16,42,67,0.05)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h3 className="text-app-text-main text-xl font-extrabold">
                  {t('requiredDocumentsPage.notesTitle')}
                </h3>

                <ul className="mt-4 space-y-3">
                  {data.notes.map((note, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: data.color }}
                      />
                      <p className="text-app-text-muted text-[15px] leading-7">
                        {note}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                className="rounded-3xl px-4 py-6 text-white"
                style={{ backgroundColor: 'var(--color-brand-navy)' }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h3 className="text-xl font-extrabold">
                  {t('requiredDocumentsPage.helpTitle')}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/80">
                  {t('requiredDocumentsPage.helpDescription')}
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    to="/register-student"
                    className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
                    style={{ backgroundColor: data.color }}
                  >
                    {t('requiredDocumentsPage.registerButton')}
                  </Link>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
                  >
                    {t('requiredDocumentsPage.contactButton')}
                  </Link>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        </motion.section>
      </div>
    </main>
  );
}

export default RequiredDocumentsPage;
