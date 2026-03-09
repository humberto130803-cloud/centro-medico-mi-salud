import { FaInstagram, FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { siteConfig } from '../siteConfig';

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={siteConfig.logo} alt={siteConfig.businessName} className="h-12 w-auto rounded-lg" />
              <span className="font-heading font-bold text-lg">Centro Médico<br />Mi Salud</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Atención médica accesible y de calidad para toda la familia en Ciudad de Panamá.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href={siteConfig.whatsappLinkSimple}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-primary-light shrink-0" />
                <a href={`tel:+507${siteConfig.phone.replace('-', '')}`} className="hover:text-white transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-green-400 shrink-0" />
                <a href={siteConfig.whatsappLinkSimple} className="hover:text-white transition-colors">
                  {siteConfig.whatsapp}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-light shrink-0 mt-0.5" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <FaClock className="text-primary-light shrink-0" />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Servicios</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              {siteConfig.services.map((s) => (
                <li key={s.title}>
                  <a href="#servicios" className="hover:text-white transition-colors">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {siteConfig.businessName}. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a href="https://axiomsais.org" target="_blank" rel="noopener noreferrer" className="text-primary-light hover:text-white transition-colors">
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
