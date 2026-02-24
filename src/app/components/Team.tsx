import { Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';

const team = [
  {
    name: 'Dr. Carlos Mendoza',
    role: 'Socio Fundador - Derecho Corporativo',
    image: 'https://images.unsplash.com/photo-1605602517229-cdbfc3dfb70c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwYXR0b3JuZXklMjBidXNpbmVzc3xlbnwxfHx8fDE3NzA3NzkzMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: '20+ años de experiencia en derecho corporativo y mercantil.',
  },
  {
    name: 'Dra. María González',
    role: 'Socia - Derecho Laboral',
    image: 'https://images.unsplash.com/photo-1736939678218-bd648b5ef3bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGxhd3llciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzA3NzkzMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Especialista en derecho laboral y relaciones colectivas de trabajo.',
  },
  {
    name: 'Dr. Roberto Martínez',
    role: 'Socio - Derecho Civil y Penal',
    image: 'https://images.unsplash.com/photo-1689289850611-2e2514c058f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBsYXd5ZXIlMjBoaXNwYW5pY3xlbnwxfHx8fDE3NzA3NzkzMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Experto en litigios civiles y defensa penal estratégica.',
  },
];

export function Team() {
  return (
    <section id="equipo" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-amber-500 tracking-wider">NUESTRO EQUIPO</span>
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4 mt-4">
            Profesionales Comprometidos
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Contamos con un equipo de abogados altamente calificados y con vasta experiencia
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-amber-400 text-sm">
                    {member.role}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-600 mb-4">
                  {member.description}
                </p>
                <div className="flex gap-3">
                  <button className="w-10 h-10 bg-slate-100 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors group">
                    <Linkedin className="w-5 h-5 text-slate-600 group-hover:text-white" />
                  </button>
                  <button className="w-10 h-10 bg-slate-100 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors group">
                    <Mail className="w-5 h-5 text-slate-600 group-hover:text-white" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
