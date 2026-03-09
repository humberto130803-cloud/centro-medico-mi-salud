import { motion } from 'framer-motion';
import { FaHeartbeat, FaUsers, FaShieldAlt } from 'react-icons/fa';

const values = [
  { icon: FaHeartbeat, title: 'Compromiso', text: 'Dedicados al bienestar de nuestros pacientes con atención humana y profesional.' },
  { icon: FaUsers, title: 'Accesibilidad', text: 'Precios económicos y múltiples sucursales para que la salud esté al alcance de todos.' },
  { icon: FaShieldAlt, title: 'Confianza', text: 'Más de 13,000 personas confían en nosotros a través de nuestras redes sociales.' },
];

export default function About() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-primary-pastel/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Sobre nosotros</span>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary-dark mt-2 mb-6">
              Cuidamos de tu salud y la de tu familia
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              En Centro Médico Mi Salud brindamos atención médica accesible y de calidad
              en Ciudad de Panamá. Con 5 sucursales activas y atención las 24 horas en
              nuestra sede principal, estamos siempre disponibles para cuidar de usted
              y los suyos.
            </p>
            <div className="space-y-5">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                    <v.icon className="text-accent text-lg" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-primary-dark">{v.title}</h3>
                    <p className="text-gray-soft text-sm mt-1">{v.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/google_photo_2.jpg"
                alt="Instalaciones Centro Médico Mi Salud"
                className="w-full h-80 md:h-[28rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-accent text-white p-5 rounded-2xl shadow-lg hidden md:block">
              <p className="font-heading font-bold text-3xl">24h</p>
              <p className="text-sm font-medium">Atención continua</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
