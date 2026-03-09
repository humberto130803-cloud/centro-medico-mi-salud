import { motion } from 'framer-motion';

const photos = [
  { src: '/google_photo_3.jpg', alt: 'Instalaciones 1' },
  { src: '/google_photo_4.jpg', alt: 'Instalaciones 2' },
  { src: '/google_photo_5.jpg', alt: 'Instalaciones 3' },
  { src: '/google_photo_6.jpg', alt: 'Instalaciones 4' },
  { src: '/google_photo_7.jpg', alt: 'Instalaciones 5' },
  { src: '/google_photo_8.jpg', alt: 'Instalaciones 6' },
];

export default function Gallery() {
  return (
    <section className="py-20 bg-primary-pastel/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Nuestras instalaciones</span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-primary-dark mt-2">
            Conozca nuestro centro médico
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-40 md:h-56 object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
