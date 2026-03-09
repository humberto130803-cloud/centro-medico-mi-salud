import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaPhone } from 'react-icons/fa';
import { siteConfig } from '../siteConfig';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Promociones', href: '#promociones' },
  { label: 'Sucursales', href: '#sucursales' },
  { label: 'Preguntas', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#inicio" className="flex items-center gap-3">
            <img src={siteConfig.logo} alt={siteConfig.businessName} className="h-10 md:h-14 w-auto rounded-lg" />
            <span className="font-heading font-bold text-primary-dark text-sm md:text-base leading-tight hidden sm:block">
              Centro Médico<br />Mi Salud
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-primary font-medium transition-colors text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:+507${siteConfig.phone.replace('-', '')}`}
              className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-primary-dark transition-colors"
            >
              <FaPhone className="text-xs" />
              {siteConfig.phone}
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-primary-dark"
            aria-label="Menú"
          >
            {open ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 px-4 text-gray-700 hover:bg-primary-pastel hover:text-primary-dark rounded-lg font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={`tel:+507${siteConfig.phone.replace('-', '')}`}
                className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-full font-semibold mt-3"
              >
                <FaPhone />
                Llamar: {siteConfig.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
