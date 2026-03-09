import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaMobileAlt, FaClock, FaStar } from 'react-icons/fa';
import { siteConfig } from '../siteConfig';

export default function Locations() {
  return (
    <section id="sucursales" className="py-20 bg-gradient-to-b from-primary-pastel/20 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Sucursales</span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary-dark mt-2">
            Estamos cerca de usted
          </h2>
          <p className="text-gray-soft mt-4 max-w-2xl mx-auto">
            Con múltiples ubicaciones en Ciudad de Panamá, siempre hay un Centro Médico Mi Salud cerca de su comunidad.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.branches.map((branch, i) => (
            <motion.div
              key={branch.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border ${branch.isMain ? 'border-accent ring-1 ring-accent/30' : 'border-gray-100'} ${branch.comingSoon ? 'opacity-70' : ''}`}
            >
              {branch.isMain && (
                <span className="absolute -top-3 left-6 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <FaStar className="text-[10px]" />
                  Sede Principal
                </span>
              )}
              {branch.comingSoon && (
                <span className="absolute -top-3 left-6 bg-gray-400 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Próximamente
                </span>
              )}

              <div className="flex items-start gap-3 mb-4 mt-1">
                <FaMapMarkerAlt className="text-primary text-lg mt-0.5 shrink-0" />
                <h3 className="font-heading font-bold text-primary-dark text-lg">{branch.name}</h3>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                {branch.phone && (
                  <div className="flex items-center gap-2">
                    <FaPhone className="text-primary/60 text-xs" />
                    <a href={`tel:+507${branch.phone.replace('-', '')}`} className="hover:text-primary transition-colors">
                      {branch.phone}
                    </a>
                  </div>
                )}
                {branch.cell && (
                  <div className="flex items-center gap-2">
                    <FaMobileAlt className="text-primary/60 text-xs" />
                    <a href={`tel:+507${branch.cell.replace('-', '')}`} className="hover:text-primary transition-colors">
                      {branch.cell}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <FaClock className="text-primary/60 text-xs" />
                  <span>{branch.hours}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
