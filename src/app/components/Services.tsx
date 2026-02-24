import { Scale, Building2, Users, FileText, Briefcase, Home, Shield } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    icon: Building2,
    title: 'Derecho Corporativo',
    description: 'Asesoramiento integral en constitución de sociedades, fusiones y adquisiciones.',
  },
  {
    icon: Users,
    title: 'Derecho Laboral',
    description: 'Defensa y asesoría en conflictos laborales, contratos y negociaciones colectivas.',
  },
  {
    icon: FileText,
    title: 'Derecho Civil',
    description: 'Contratos, responsabilidad civil, herencias y derecho de familia.',
  },
  {
    icon: Briefcase,
    title: 'Derecho Comercial',
    description: 'Asesoría en operaciones comerciales, contratos mercantiles y resolución de disputas.',
  },
  {
    icon: Home,
    title: 'Derecho Inmobiliario',
    description: 'Compraventa, arrendamientos y regularización de propiedades.',
  },
  {
    icon: Shield,
    title: 'Derecho Penal',
    description: 'Defensa penal especializada con estrategias efectivas y personalizadas.',
  },
];

export function Services() {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Scale className="w-6 h-6 text-amber-500" />
            <span className="text-amber-500 tracking-wider">ÁREAS DE PRÁCTICA</span>
          </div>
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Ofrecemos soluciones legales especializadas en múltiples áreas del derecho
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-50 p-8 rounded-xl hover:shadow-xl transition-shadow group"
              >
                <div className="w-14 h-14 bg-amber-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                  <Icon className="w-7 h-7 text-amber-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
