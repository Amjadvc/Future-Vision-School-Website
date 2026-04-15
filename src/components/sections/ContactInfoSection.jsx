import { motion } from 'framer-motion';
import ContactForm from '@/features/contact-form/components/ContactForm';
import ContactInfoCard from '@/features/contact-form/components/ContactInfoCard';
import ContactMapCard from '@/features/contact-form/components/ContactMapCard';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

function ContactInfoSection() {
  return (
    <section className="bg-app-page-gradient relative overflow-hidden px-4 pt-15 pb-15 lg:px-10 lg:pt-20 lg:pb-20">
      <div className="relative z-10 container mx-auto flex flex-col gap-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
          >
            <ContactForm />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.3 }}
            className="h-full w-full"
          >
            <ContactMapCard />
          </motion.div>
        </div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.5 }}
        >
          <ContactInfoCard />
        </motion.div>
      </div>
    </section>
  );
}

export default ContactInfoSection;
