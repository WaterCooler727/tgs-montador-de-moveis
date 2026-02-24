import { Sofa, Bed, ChefHat, Briefcase, Home, Package } from 'lucide-react';

const services = [
  {
    icon: Sofa,
    title: 'Móveis de Sala',
    description: 'Estantes, racks, sofás modulares e todos os tipos de móveis para sua sala de estar.'
  },
  {
    icon: Bed,
    title: 'Móveis de Quarto',
    description: 'Guarda-roupas, camas, cômodas e criados-mudos montados com precisão.'
  },
  {
    icon: ChefHat,
    title: 'Móveis de Cozinha',
    description: 'Armários, balcões, ilhas e todos os móveis planejados para sua cozinha.'
  },
  {
    icon: Briefcase,
    title: 'Móveis de Escritório',
    description: 'Mesas, estantes, armários e toda a mobília para seu home office.'
  },
  {
    icon: Home,
    title: 'Móveis Planejados',
    description: 'Montagem especializada de móveis sob medida de qualquer fabricante.'
  },
  {
    icon: Package,
    title: 'Desmontagem',
    description: 'Serviço de desmontagem cuidadosa para mudanças e reorganização.'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Serviços Oferecidos
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Montagem profissional para todos os tipos de móveis, com garantia de qualidade e acabamento perfeito.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-amber-400"
            >
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                <service.icon className="w-7 h-7 text-amber-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
