import { motion } from 'framer-motion';
import { FaWhatsapp, FaCheck, FaStar } from 'react-icons/fa';
import { siteConfig } from '../siteConfig';

export default function Promos() {
  return (
    <section id="promociones" className="py-20 bg-gradient-to-br from-primary-dark via-primary-dark to-primary overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Promociones especiales</span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white mt-2">
            Paquetes de laboratorio a precios increíbles
          </h2>
          <p className="text-blue-200 mt-4 max-w-2xl mx-auto">
            Cuidar de su salud no tiene que ser costoso. Aproveche nuestros paquetes promocionales.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {siteConfig.promos.map((promo, i) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative bg-white rounded-3xl p-8 shadow-2xl ${i === 2 ? 'ring-2 ring-accent' : ''}`}
            >
              {promo.badge && (
                <span className="absolute -top-3 right-6 bg-accent text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                  <FaStar className="text-[10px]" />
                  {promo.badge}
                </span>
              )}
              <h3 className="font-heading font-bold text-primary-dark text-xl mb-2">{promo.title}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-heading font-extrabold text-primary">{promo.price}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {promo.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-600 text-sm">
                    <FaCheck className="text-green-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-full font-semibold transition-all hover:scale-105"
              >
                <FaWhatsapp size={20} />
                Consultar
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
