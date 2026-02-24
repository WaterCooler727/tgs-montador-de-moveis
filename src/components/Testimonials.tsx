import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { getData } from '../lib/api';

// Tipo para depoimentos
interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
  created_at: string;
}

const defaultTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Maria Silva',
    location: 'São Paulo - SP',
    rating: 5,
    text: 'Excelente profissional! Montou meu guarda-roupa planejado com muito capricho. Pontual, educado e deixou tudo limpo após o serviço. Super recomendo!',
    service: 'Guarda-roupa Planejado',
    created_at: ''
  },
  {
    id: '2',
    name: 'Carlos Oliveira',
    location: 'Guarulhos - SP',
    rating: 5,
    text: 'Contratei o Tiago para montar toda a cozinha planejada. Trabalho impecável! Muito atencioso e prestativo. Com certeza vou chamar novamente.',
    service: 'Cozinha Completa',
    created_at: ''
  },
  {
    id: '3',
    name: 'Ana Paula',
    location: 'Santo André - SP',
    rating: 5,
    text: 'Profissional nota 10! Montou os móveis do quarto do bebê com muito cuidado. Preço justo e trabalho de qualidade. Já indiquei para várias amigas.',
    service: 'Quarto Infantil',
    created_at: ''
  },
  {
    id: '4',
    name: 'Roberto Santos',
    location: 'São Bernardo - SP',
    rating: 5,
    text: 'Muito satisfeito com o serviço! Montou meu home office rapidamente e com muita qualidade. Profissional experiente que sabe o que faz.',
    service: 'Home Office',
    created_at: ''
  },
  {
    id: '5',
    name: 'Juliana Costa',
    location: 'Osasco - SP',
    rating: 5,
    text: 'Adorei o trabalho! Montou minha estante e rack com perfeição. Muito cuidadoso com os móveis e com o ambiente. Super indico!',
    service: 'Estante e Rack',
    created_at: ''
  },
  {
    id: '6',
    name: 'Fernando Lima',
    location: 'Diadema - SP',
    rating: 5,
    text: 'Profissional sério e competente. Montou os móveis da minha sala e deixou tudo perfeito. Pontualidade e qualidade garantidas!',
    service: 'Móveis de Sala',
    created_at: ''
  }
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(defaultTestimonials);

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    const data = await getData<Testimonial[]>('testimonials');
    if (data && data.length > 0) setTestimonials(data);
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-slate-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            O que Dizem Meus Clientes
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A satisfação dos clientes é minha maior conquista. Veja alguns depoimentos de quem já confiou no meu trabalho.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 relative"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shadow-lg">
                <Quote className="w-6 h-6 text-white" />
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-slate-700 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              <div className="pt-4 border-t border-slate-100">
                <div className="font-semibold text-slate-900">{testimonial.name}</div>
                <div className="text-sm text-slate-500 mt-1">{testimonial.location}</div>
                <div className="inline-block mt-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                  {testimonial.service}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-4 rounded-xl shadow-md">
            <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
            <span className="text-2xl font-bold text-slate-900">5.0</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-600">Avaliação média de {testimonials.length} clientes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
