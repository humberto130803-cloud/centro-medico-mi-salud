import { motion } from 'framer-motion';
import { FaClock, FaFlask, FaMapMarkerAlt, FaMoneyBillWave } from 'react-icons/fa';

const items = [
  { icon: FaClock, label: 'Atención 24 horas', sub: 'Sede principal' },
  { icon: FaFlask, label: 'Sin cita previa', sub: 'Laboratorio clínico' },
  { icon: FaMapMarkerAlt, label: '6 sucursales', sub: 'En Ciudad de Panamá' },
  { icon: FaMoneyBillWave, label: 'Precios accesibles', sub: 'Para toda la familia' },
];

export default function TrustBar() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-4"
            >
              <div className="w-14 h-14 bg-primary-pastel rounded-2xl flex items-center justify-center mb-3">
                <item.icon className="text-primary text-xl" />
              </div>
              <h3 className="font-heading font-bold text-primary-dark text-sm md:text-base">{item.label}</h3>
              <p className="text-gray-soft text-xs md:text-sm mt-1">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
