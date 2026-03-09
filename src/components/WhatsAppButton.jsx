import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { siteConfig } from '../siteConfig';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={siteConfig.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 transition-colors hover:scale-110"
      aria-label="WhatsApp"
    >
      <FaWhatsapp size={32} />
    </motion.a>
  );
}
