import { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { getData } from '../lib/api';

// Tipo para projetos
interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  created_at: string;
}

const defaultProjects: Project[] = [
  {
    id: '1',
    image_url: '/imgs/IMG%201.jpeg',
    title: 'Guarda-Roupa Planejado',
    category: 'Quarto',
    description: 'Montagem de guarda-roupa com 6 portas e compartimentos internos.',
    created_at: ''
  },
  {
    id: '2',
    image_url: '/imgs/IMG%202.jpeg',
    title: 'Estante Moderna',
    category: 'Sala',
    description: 'Montagem de estante modular para sala de estar com nichos.',
    created_at: ''
  },
  {
    id: '3',
    image_url: '/imgs/IMG%203.jpeg',
    title: 'Cozinha Completa',
    category: 'Cozinha',
    description: 'Montagem completa de armários superiores e inferiores.',
    created_at: ''
  },
  {
    id: '4',
    image_url: '/imgs/IMG%204.jpeg',
    title: 'Home Office',
    category: 'Escritório',
    description: 'Mesa em L com gaveteiro e estante suspensa.',
    created_at: ''
  },
  {
    id: '5',
    image_url: '/imgs/IMG%205.jpeg',
    title: 'Quarto Infantil',
    category: 'Quarto',
    description: 'Montagem de berço, cômoda e prateleiras decorativas.',
    created_at: ''
  },
  {
    id: '6',
    image_url: '/imgs/IMG%206.jpeg',
    title: 'Rack com Painel',
    category: 'Sala',
    description: 'Instalação de rack e painel para TV de até 65 polegadas.',
    created_at: ''
  }
];

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>(defaultProjects);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    const data = await getData<Project[]>('projects');
    if (data && data.length > 0) setProjects(data);
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Projetos Realizados
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Confira alguns dos trabalhos que já realizei. Cada projeto é executado com atenção aos detalhes e compromisso com a excelência.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="inline-block px-3 py-1 bg-amber-500 text-slate-900 rounded-full text-sm font-medium mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-slate-200 text-sm">{project.description}</p>
                </div>
              </div>

              <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ExternalLink className="w-5 h-5 text-slate-900" />
              </div>

              <div className="bg-white p-6 md:group-hover:hidden">
                <div className="inline-block px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-3">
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
  );
}
