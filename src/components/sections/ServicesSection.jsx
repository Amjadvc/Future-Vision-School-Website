import ServicesSlider from '../ui/ServicesSlider';
import { motion } from 'framer-motion';

export default function ServicesSection() {
  return (
    <motion.section
      className="Services bg-app-surface-white relative overflow-hidden px-4 py-15 lg:px-10 lg:py-20"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container mx-auto">
        <ServicesSlider />
      </div>
    </motion.section>
  );
}
