import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    name: 'Ana Rodríguez',
    role: 'Directora Ejecutiva',
    company: 'Tech Solutions SA',
    content: 'Excelente asesoramiento en la constitución de nuestra empresa. El equipo demostró profesionalismo y conocimiento profundo del derecho corporativo.',
    rating: 5,
  },
  {
    name: 'Juan Pérez',
    role: 'Empresario',
    company: 'Pérez & Asociados',
    content: 'Gracias a su representación legal, logramos resolver un conflicto laboral complejo de manera favorable. Altamente recomendados.',
    rating: 5,
  },
  {
    name: 'Laura Martínez',
    role: 'Propietaria',
    company: 'Inmobiliaria del Centro',
    content: 'Nos ayudaron con una transacción inmobiliaria complicada. Su atención al detalle y dedicación fue excepcional.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-amber-500 tracking-wider">TESTIMONIOS</span>
          <h2 className="text-4xl md:text-5xl text-white mb-4 mt-4">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            La satisfacción de nuestros clientes es nuestro mayor logro
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-800 p-8 rounded-xl relative"
            >
              <Quote className="w-12 h-12 text-amber-500/20 absolute top-6 right-6" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                ))}
              </div>

              <p className="text-slate-300 mb-6 relative z-10">
                "{testimonial.content}"
              </p>

              <div className="border-t border-slate-700 pt-4">
                <div className="text-white mb-1">
                  {testimonial.name}
                </div>
                <div className="text-sm text-slate-400">
                  {testimonial.role}
                </div>
                <div className="text-sm text-amber-500">
                  {testimonial.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
