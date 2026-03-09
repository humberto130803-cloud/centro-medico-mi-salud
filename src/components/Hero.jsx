import { motion } from 'framer-motion';
import { FaWhatsapp, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { siteConfig } from '../siteConfig';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100dvh] flex items-center overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/google_photo_1.jpg"
          alt="Centro Médico Mi Salud"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/90 via-primary-dark/75 to-primary/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-accent/20 text-accent-light px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm border border-accent/30">
              <FaClock className="text-accent" />
              Atención 24 horas
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-6"
          >
            Tu salud, nuestra{' '}
            <span className="text-accent">prioridad</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-blue-100 mb-8 leading-relaxed"
          >
            Atención médica accesible y de calidad para toda la familia.
            Medicina general, laboratorio clínico, ortopedia, ginecología y más.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg shadow-green-500/30"
            >
              <FaWhatsapp size={24} />
              Escríbenos por WhatsApp
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all backdrop-blur-sm border border-white/20"
            >
              Ver servicios
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex items-center gap-2 text-blue-200 text-sm"
          >
            <FaMapMarkerAlt className="text-accent" />
            <span>{siteConfig.address} — 6 sucursales en Ciudad de Panamá</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 50L48 45C96 40 192 30 288 33C384 36 480 52 576 58C672 64 768 60 864 52C960 44 1056 32 1152 30C1248 28 1344 36 1392 40L1440 44V100H0V50Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
