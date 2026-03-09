import { motion } from 'framer-motion';
import { FaStethoscope, FaBone, FaFemale, FaBrain, FaFlask, FaAmbulance } from 'react-icons/fa';
import { siteConfig } from '../siteConfig';

const iconMap = {
  FaStethoscope, FaBone, FaFemale, FaBrain, FaFlask, FaAmbulance,
};

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Nuestros servicios</span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary-dark mt-2">
            Atención médica integral
          </h2>
          <p className="text-gray-soft mt-4 max-w-2xl mx-auto">
            Contamos con un equipo de profesionales dedicados a brindarle la mejor atención en diversas especialidades médicas.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-gradient-to-br from-primary-pastel/40 to-white border border-primary-pastel rounded-2xl p-7 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-primary/10 group-hover:bg-primary rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon className="text-primary group-hover:text-white text-2xl transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-bold text-primary-dark text-lg mb-2">{service.title}</h3>
                <p className="text-gray-soft text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
