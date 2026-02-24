import { useState, useEffect, useRef } from 'react';
import { Plus, Pencil, Trash2, Save, X, Upload } from 'lucide-react';
import { sanitizeText } from '../../lib/sanitize';
import { uploadImage } from '../../lib/upload';
import { getData, setData } from '../../lib/api';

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
    title: 'Guarda-Roupa Planejado',
    description: 'Montagem de guarda-roupa com 6 portas e compartimentos internos.',
    image_url: '/imgs/IMG%201.jpeg',
    category: 'Quarto',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Estante Moderna',
    description: 'Montagem de estante modular para sala de estar com nichos.',
    image_url: '/imgs/IMG%202.jpeg',
    category: 'Sala',
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Cozinha Completa',
    description: 'Montagem completa de armários superiores e inferiores.',
    image_url: '/imgs/IMG%203.jpeg',
    category: 'Cozinha',
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Home Office',
    description: 'Mesa em L com gaveteiro e estante suspensa.',
    image_url: '/imgs/IMG%204.jpeg',
    category: 'Escritório',
    created_at: new Date().toISOString()
  },
  {
    id: '5',
    title: 'Quarto Infantil',
    description: 'Montagem de berço, cômoda e prateleiras decorativas.',
    image_url: '/imgs/IMG%205.jpeg',
    category: 'Quarto',
    created_at: new Date().toISOString()
  },
  {
    id: '6',
    title: 'Rack com Painel',
    description: 'Instalação de rack e painel para TV de até 65 polegadas.',
    image_url: '/imgs/IMG%206.jpeg',
    category: 'Sala',
    created_at: new Date().toISOString()
  }
];

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image_url: '',
    category: ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    const data = await getData<Project[]>('projects');
    setProjects(data && data.length > 0 ? data : defaultProjects);
    setLoading(false);
  };

  const saveProjects = async (data: Project[]) => {
    await setData('projects', data);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione apenas arquivos de imagem.');
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      alert('A imagem deve ter no máximo 20MB.');
      return;
    }

    setUploading(true);

    try {
      const url = await uploadImage(file);
      setFormData(prev => ({ ...prev, image_url: url }));
    } catch (err) {
      alert('Erro ao fazer upload: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async () => {
    if (!formData.title || !formData.image_url) {
      alert('Preencha o título e adicione uma imagem.');
      return;
    }

    const sanitizedData = {
      title: sanitizeText(formData.title),
      description: sanitizeText(formData.description),
      image_url: formData.image_url,
      category: sanitizeText(formData.category)
    };

    if (!sanitizedData.image_url.startsWith('http://') &&
        !sanitizedData.image_url.startsWith('https://') &&
        !sanitizedData.image_url.startsWith('/')) {
      alert('URL da imagem inválida. Use uma URL ou faça upload de uma imagem.');
      return;
    }

    const newProject: Project = {
      id: editingProject?.id || Date.now().toString(),
      ...sanitizedData,
      created_at: editingProject?.created_at || new Date().toISOString()
    };

    let updated: Project[];
    if (editingProject) {
      updated = projects.map(p => p.id === editingProject.id ? newProject : p);
    } else {
      updated = [newProject, ...projects];
    }

    try {
      await saveProjects(updated);
      setProjects(updated);
      resetForm();
    } catch (err) {
      alert('Erro ao salvar: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este projeto?')) return;

    const updated = projects.filter(p => p.id !== id);
    try {
      await saveProjects(updated);
      setProjects(updated);
    } catch (err) {
      alert('Erro ao excluir: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      image_url: project.image_url,
      category: project.category
    });
    setIsCreating(true);
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', image_url: '', category: '' });
    setEditingProject(null);
    setIsCreating(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900">Projetos Realizados</h2>
        {!isCreating && (
          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus className="w-5 h-5" />
            Adicionar Projeto
          </button>
        )}
      </div>

      {isCreating && (
        <div className="bg-slate-50 rounded-xl p-6 mb-6">
          <h3 className="font-semibold text-slate-900 mb-4">
            {editingProject ? 'Editar Projeto' : 'Novo Projeto'}
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Título *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Ex: Cozinha Planejada"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Categoria
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Ex: Cozinha, Quarto, Sala"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Imagem *
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Cole uma URL ou clique no botão para upload"
                    disabled={uploading}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="p-2 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 rounded-lg transition-colors"
                    title="Fazer upload de imagem para o servidor"
                  >
                    {uploading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Upload className="w-5 h-5 text-white" />
                    )}
                  </button>
                </div>

                {uploading && (
                  <div className="flex items-center gap-2 text-sm text-amber-600">
                    <div className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                    <span>Enviando imagem para o servidor...</span>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-500 mt-1">
                Cole uma URL externa ou clique no botão para enviar do seu dispositivo (máx 20MB)
              </p>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Descrição
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                rows={3}
                placeholder="Descreva o projeto realizado..."
              />
            </div>
          </div>

          {formData.image_url && (
            <div className="mt-4">
              <p className="text-sm font-medium text-slate-700 mb-2">Preview:</p>
              <img
                src={formData.image_url}
                alt="Preview"
                className="w-48 h-32 object-cover rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=Imagem+não+encontrada';
                }}
              />
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <Save className="w-5 h-5" />
              Salvar
            </button>
            <button
              onClick={resetForm}
              className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <X className="w-5 h-5" />
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="aspect-video relative">
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              {project.category && (
                <span className="absolute top-2 left-2 px-2 py-1 bg-amber-500 text-white text-xs font-medium rounded">
                  {project.category}
                </span>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-slate-900 mb-1">{project.title}</h3>
              <p className="text-sm text-slate-500 line-clamp-2">{project.description}</p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleEdit(project)}
                  className="flex items-center gap-1 text-sm text-amber-600 hover:text-amber-700"
                >
                  <Pencil className="w-4 h-4" />
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                  Excluir
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          Nenhum projeto cadastrado. Clique em "Adicionar Projeto" para começar.
        </div>
      )}
    </div>
  );
}
