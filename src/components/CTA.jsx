import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { siteConfig } from '../siteConfig';

export default function CTA() {
  return (
    <section id="contacto" className="relative py-20 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0">
        <img
          src="/google_photo_3.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 to-primary/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white mb-6">
            ¿Listo para cuidar de su salud?
          </h2>
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Contáctenos hoy y agende su cita. Atendemos sin cita previa en laboratorio y urgencias las 24 horas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg shadow-green-500/30"
            >
              <FaWhatsapp size={24} />
              WhatsApp: {siteConfig.whatsapp}
            </a>
            <a
              href={`tel:+507${siteConfig.phone.replace('-', '')}`}
              className="inline-flex items-center justify-center gap-3 bg-white/15 hover:bg-white/25 text-white px-8 py-4 rounded-full font-bold text-lg transition-all backdrop-blur-sm border border-white/20"
            >
              <FaPhoneAlt size={20} />
              Llamar: {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
