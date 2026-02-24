import { useState, useEffect } from 'react';
import { Home, Palette, Star, CheckCircle, Phone, MessageCircle, ChevronLeft, Sparkles, Shield, Sofa, PaintBucket } from 'lucide-react';
import { useSettings } from '../lib/useSettings';
import { getData } from '../lib/api';
import { trackWhatsAppConversion, trackPhoneConversion } from '../lib/gtag';

// Tipos
interface WrapProject {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
}

interface WrapColor {
  id: string;
  name: string;
  type: 'cor' | 'textura';
  hex_color: string;
  image_url?: string;
}

// Dados padrão
const defaultProjects: WrapProject[] = [
  {
    id: '1',
    title: 'Cozinha - Mármore Branco',
    description: 'Envelopamento completo dos armários de cozinha em padrão mármore branco.',
    image_url: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Móveis'
  },
  {
    id: '2',
    title: 'Parede Sala - Madeira Rústica',
    description: 'Revestimento de parede da sala de estar com textura de madeira rústica.',
    image_url: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Paredes'
  },
  {
    id: '3',
    title: 'Guarda-Roupa - Preto Fosco',
    description: 'Renovação de guarda-roupa antigo com adesivo preto fosco e puxadores novos.',
    image_url: 'https://images.pexels.com/photos/6585601/pexels-photo-6585601.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Móveis'
  },
  {
    id: '4',
    title: 'Banheiro - Pastilhas Adesivas',
    description: 'Aplicação de revestimento adesivo em paredes do banheiro com padrão de pastilhas.',
    image_url: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Paredes'
  }
];

const defaultColors: WrapColor[] = [
  { id: '1', name: 'Preto Fosco', type: 'cor', hex_color: '#1a1a1a' },
  { id: '2', name: 'Branco Neve', type: 'cor', hex_color: '#f5f5f5' },
  { id: '3', name: 'Cinza Concreto', type: 'cor', hex_color: '#8c8c8c' },
  { id: '4', name: 'Bege Areia', type: 'cor', hex_color: '#d4b896' },
  { id: '5', name: 'Azul Petróleo', type: 'cor', hex_color: '#1e3a5f' },
  { id: '6', name: 'Verde Sage', type: 'cor', hex_color: '#9caf88' },
  { id: '7', name: 'Rosa Antigo', type: 'cor', hex_color: '#c4a0a0' },
  { id: '8', name: 'Terracota', type: 'cor', hex_color: '#c46a3a' },
  { id: '9', name: 'Madeira Carvalho', type: 'textura', hex_color: '#8B6914' },
  { id: '10', name: 'Mármore Branco', type: 'textura', hex_color: '#e8e8e8' },
  { id: '11', name: 'Mármore Negro', type: 'textura', hex_color: '#2d2d2d' },
  { id: '12', name: 'Cimento Queimado', type: 'textura', hex_color: '#a0a0a0' },
];

const services = [
  {
    icon: Home,
    title: 'Envelopamento de Móveis',
    description: 'Renovação completa de armários, mesas, estantes e outros móveis com acabamento profissional.'
  },
  {
    icon: PaintBucket,
    title: 'Envelopamento de Paredes',
    description: 'Revestimento adesivo para paredes com texturas e cores variadas, sem sujeira de obra.'
  },
  {
    icon: Sofa,
    title: 'Móveis Planejados',
    description: 'Personalização de móveis planejados com adesivos de alta qualidade e durabilidade.'
  },
  {
    icon: Sparkles,
    title: 'Texturas Especiais',
    description: 'Aplicação de texturas como mármore, madeira, cimento queimado e pastilhas adesivas.'
  },
  {
    icon: Shield,
    title: 'Película Protetora',
    description: 'Proteção para superfícies contra riscos, umidade e desgaste do dia a dia.'
  },
  {
    icon: Palette,
    title: 'Remoção de Envelopamento',
    description: 'Remoção segura de adesivos antigos sem danificar a superfície original.'
  }
];

export default function Envelopamento() {
  const settings = useSettings();
  const [projects, setProjects] = useState<WrapProject[]>(defaultProjects);
  const [colors, setColors] = useState<WrapColor[]>(defaultColors);
  const [filterType, setFilterType] = useState<'all' | 'cor' | 'textura'>('all');
  const [avgRating, setAvgRating] = useState(5.0);
  const [totalReviews, setTotalReviews] = useState(0);

  useEffect(() => {
    const load = async () => {
      const [savedProjects, savedColors, testimonials] = await Promise.all([
        getData<WrapProject[]>('wrap-projects'),
        getData<WrapColor[]>('wrap-colors'),
        getData<{ rating: number }[]>('testimonials'),
      ]);

      if (savedProjects && savedProjects.length > 0) setProjects(savedProjects);
      if (savedColors && savedColors.length > 0) setColors(savedColors);

      if (testimonials && testimonials.length > 0) {
        setTotalReviews(testimonials.length);
        const sum = testimonials.reduce((acc, t) => acc + t.rating, 0);
        setAvgRating(Math.round((sum / testimonials.length) * 10) / 10);
      } else {
        setTotalReviews(6);
        setAvgRating(5.0);
      }
    };
    load().catch(console.error);
  }, []);

  const filteredColors = filterType === 'all'
    ? colors
    : colors.filter(c => c.type === filterType);

  const scrollToContact = () => {
    document.getElementById('wrap-contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900 shadow-lg py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm">Voltar</span>
            </a>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Home className="w-5 h-5 text-purple-400" />
              </div>
              <span className="font-bold text-lg text-white">TGS Envelopamento</span>
            </div>
            <button
              onClick={scrollToContact}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
            >
              Orçamento
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 sm:pt-28 sm:pb-32 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Home className="w-5 h-5 text-purple-400" />
                <span className="text-sm font-medium">Envelopamento Residencial</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                TGS
                <span className="block text-purple-400 mt-2">Envelopamento</span>
              </h1>

              <p className="text-xl text-slate-300 leading-relaxed">
                Transforme seus ambientes com envelopamento profissional.
                Renove móveis, paredes e superfícies com cores e texturas exclusivas.
              </p>

              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Películas Premium</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Garantia de 3 Anos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Instalação Profissional</span>
                </div>
              </div>

              <button
                onClick={scrollToContact}
                className="group bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl inline-flex items-center gap-2"
              >
                Solicitar Orçamento
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-2xl opacity-20"></div>
              <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center justify-center mb-2">
                      <Star className="w-8 h-8 text-purple-400 fill-purple-400" />
                    </div>
                    <div className="text-3xl font-bold">{avgRating}</div>
                    <div className="text-sm text-slate-300">Avaliação</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <div className="text-3xl font-bold">{totalReviews}</div>
                    <div className="text-sm text-slate-300">Avaliações</div>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl col-span-2">
                    <div className="text-3xl font-bold">{colors.length}+</div>
                    <div className="text-sm text-slate-300">Cores Disponíveis</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Serviços */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Nossos Serviços
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Oferecemos uma gama completa de serviços de envelopamento para sua casa e seus móveis.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-purple-400"
              >
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500 transition-colors">
                  <service.icon className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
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

      {/* Cores e Texturas */}
      <section id="wrap-colors" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Cores e Texturas
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
              Explore nossa variedade de cores e texturas disponíveis para seus ambientes.
            </p>

            {/* Filtros */}
            <div className="inline-flex bg-slate-100 rounded-lg p-1 gap-1">
              <button
                onClick={() => setFilterType('all')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  filterType === 'all' ? 'bg-purple-500 text-white' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setFilterType('cor')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  filterType === 'cor' ? 'bg-purple-500 text-white' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                Cores
              </button>
              <button
                onClick={() => setFilterType('textura')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  filterType === 'textura' ? 'bg-purple-500 text-white' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                Texturas
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredColors.map((color) => (
              <div
                key={color.id}
                className="group relative bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-slate-200"
              >
                <div
                  className="aspect-square"
                  style={{
                    backgroundColor: color.hex_color,
                    backgroundImage: color.image_url ? `url(${color.image_url})` : undefined,
                    backgroundSize: 'cover'
                  }}
                >
                  {color.type === 'textura' && !color.image_url && (
                    <div className="w-full h-full flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-white/50" />
                    </div>
                  )}
                </div>
                <div className="p-3 text-center">
                  <p className="font-medium text-slate-900 text-sm">{color.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{color.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfólio */}
      <section id="wrap-projects" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Portfólio
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Confira alguns dos nossos trabalhos realizados para clientes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden bg-slate-200">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="inline-block px-3 py-1 bg-purple-500 text-white rounded-full text-sm font-medium mb-3">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-slate-200 text-sm">{project.description}</p>
                  </div>
                </div>

                <div className="bg-white p-6 md:group-hover:hidden">
                  <div className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-slate-600 text-sm">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="wrap-contact" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Solicite seu Orçamento
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Entre em contato conosco e transforme seus ambientes!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${settings.whatsapp}?text=Olá! Gostaria de um orçamento para envelopamento.`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWhatsAppConversion}
              className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
            >
              <MessageCircle className="w-6 h-6" />
              WhatsApp
            </a>
            <a
              href={`tel:+${settings.whatsapp}`}
              onClick={trackPhoneConversion}
              className="inline-flex items-center justify-center gap-3 bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
            >
              <Phone className="w-6 h-6" />
              Ligar Agora
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Home className="w-5 h-5 text-purple-400" />
            <span className="text-xl font-bold">TGS Envelopamento</span>
          </div>
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} TGS Envelopamento. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
