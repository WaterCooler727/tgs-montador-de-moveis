import { Award, Clock, Shield, ThumbsUp } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Experiência Comprovada',
    description: 'Anos de experiência na montagem de móveis de todas as marcas e modelos.'
  },
  {
    icon: Clock,
    title: 'Pontualidade',
    description: 'Respeito ao seu tempo com agendamentos precisos e serviço dentro do prazo.'
  },
  {
    icon: Shield,
    title: 'Garantia de Qualidade',
    description: 'Todos os serviços com garantia e compromisso com a sua satisfação.'
  },
  {
    icon: ThumbsUp,
    title: 'Atendimento Premium',
    description: 'Profissionalismo do início ao fim, com cuidado e respeito ao seu espaço.'
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Por que escolher o TGS?
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Sou Tiago, montador profissional especializado em transformar móveis novos em peças perfeitamente instaladas. Meu compromisso é entregar excelência em cada projeto, garantindo que seus móveis sejam montados com precisão e cuidado.
            </p>
            <p className="text-lg text-slate-400 leading-relaxed">
              Trabalho com todas as marcas do mercado: Madesa, Móveis Bechara, Notável, Politorno, Henn, e muitas outras. Cada montagem é realizada seguindo rigorosamente as especificações do fabricante, garantindo durabilidade e segurança.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
