import { useState, useEffect, useRef } from 'react';
import { Plus, Pencil, Trash2, Save, X, Upload, Home, Palette } from 'lucide-react';
import { sanitizeText } from '../../lib/sanitize';
import { uploadImage } from '../../lib/upload';
import { getData, setData } from '../../lib/api';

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

type ActiveSection = 'projects' | 'colors';

export default function AdminWrap() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('projects');

  const [projects, setProjects] = useState<WrapProject[]>([]);
  const [editingProject, setEditingProject] = useState<WrapProject | null>(null);
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [uploadingProject, setUploadingProject] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    image_url: '',
    category: ''
  });

  const [colors, setColors] = useState<WrapColor[]>([]);
  const [editingColor, setEditingColor] = useState<WrapColor | null>(null);
  const [isCreatingColor, setIsCreatingColor] = useState(false);
  const [uploadingColor, setUploadingColor] = useState(false);
  const [colorForm, setColorForm] = useState({
    name: '',
    type: 'cor' as 'cor' | 'textura',
    hex_color: '#000000',
    image_url: ''
  });

  const [loading, setLoading] = useState(true);
  const projectFileInputRef = useRef<HTMLInputElement>(null);
  const colorFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [savedProjects, savedColors] = await Promise.all([
      getData<WrapProject[]>('wrap-projects'),
      getData<WrapColor[]>('wrap-colors'),
    ]);
    setProjects(savedProjects && savedProjects.length > 0 ? savedProjects : defaultProjects);
    setColors(savedColors && savedColors.length > 0 ? savedColors : defaultColors);
    setLoading(false);
  };

  const saveProjects = async (data: WrapProject[]) => {
    await setData('wrap-projects', data);
  };

  const saveColors = async (data: WrapColor[]) => {
    await setData('wrap-colors', data);
  };

  const handleProjectFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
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

    setUploadingProject(true);
    try {
      const url = await uploadImage(file);
      setProjectForm(prev => ({ ...prev, image_url: url }));
    } catch (err) {
      alert('Erro ao fazer upload: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    } finally {
      setUploadingProject(false);
      if (projectFileInputRef.current) projectFileInputRef.current.value = '';
    }
  };

  const handleSaveProject = async () => {
    if (!projectForm.title || !projectForm.image_url) {
      alert('Preencha o título e adicione uma imagem.');
      return;
    }

    const sanitizedData = {
      title: sanitizeText(projectForm.title),
      description: sanitizeText(projectForm.description),
      image_url: projectForm.image_url,
      category: sanitizeText(projectForm.category)
    };

    if (!sanitizedData.image_url.startsWith('http://') &&
        !sanitizedData.image_url.startsWith('https://') &&
        !sanitizedData.image_url.startsWith('/')) {
      alert('URL da imagem inválida.');
      return;
    }

    const newProject: WrapProject = {
      id: editingProject?.id || Date.now().toString(),
      ...sanitizedData
    };

    let updated: WrapProject[];
    if (editingProject) {
      updated = projects.map(p => p.id === editingProject.id ? newProject : p);
    } else {
      updated = [newProject, ...projects];
    }

    try {
      await saveProjects(updated);
      setProjects(updated);
      resetProjectForm();
    } catch (err) {
      alert('Erro ao salvar: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este projeto?')) return;
    const updated = projects.filter(p => p.id !== id);
    try {
      await saveProjects(updated);
      setProjects(updated);
    } catch (err) {
      alert('Erro ao excluir: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleEditProject = (project: WrapProject) => {
    setEditingProject(project);
    setProjectForm({
      title: project.title,
      description: project.description,
      image_url: project.image_url,
      category: project.category
    });
    setIsCreatingProject(true);
  };

  const resetProjectForm = () => {
    setProjectForm({ title: '', description: '', image_url: '', category: '' });
    setEditingProject(null);
    setIsCreatingProject(false);
  };

  const handleColorFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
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

    setUploadingColor(true);
    try {
      const url = await uploadImage(file);
      setColorForm(prev => ({ ...prev, image_url: url }));
    } catch (err) {
      alert('Erro ao fazer upload: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    } finally {
      setUploadingColor(false);
      if (colorFileInputRef.current) colorFileInputRef.current.value = '';
    }
  };

  const handleSaveColor = async () => {
    if (!colorForm.name) {
      alert('Preencha o nome da cor/textura.');
      return;
    }

    const newColor: WrapColor = {
      id: editingColor?.id || Date.now().toString(),
      name: sanitizeText(colorForm.name),
      type: colorForm.type,
      hex_color: colorForm.hex_color,
      image_url: colorForm.image_url || undefined
    };

    let updated: WrapColor[];
    if (editingColor) {
      updated = colors.map(c => c.id === editingColor.id ? newColor : c);
    } else {
      updated = [newColor, ...colors];
    }

    try {
      await saveColors(updated);
      setColors(updated);
      resetColorForm();
    } catch (err) {
      alert('Erro ao salvar: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleDeleteColor = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta cor/textura?')) return;
    const updated = colors.filter(c => c.id !== id);
    try {
      await saveColors(updated);
      setColors(updated);
    } catch (err) {
      alert('Erro ao excluir: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleEditColor = (color: WrapColor) => {
    setEditingColor(color);
    setColorForm({
      name: color.name,
      type: color.type,
      hex_color: color.hex_color,
      image_url: color.image_url || ''
    });
    setIsCreatingColor(true);
  };

  const resetColorForm = () => {
    setColorForm({ name: '', type: 'cor', hex_color: '#000000', image_url: '' });
    setEditingColor(null);
    setIsCreatingColor(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Home className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Envelopamento</h2>
            <a
              href="/envelopamento"
              target="_blank"
              className="text-sm text-purple-600 hover:text-purple-700"
            >
              Ver página →
            </a>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveSection('projects')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            activeSection === 'projects'
              ? 'bg-purple-500 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Home className="w-4 h-4" />
          Portfólio
        </button>
        <button
          onClick={() => setActiveSection('colors')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            activeSection === 'colors'
              ? 'bg-purple-500 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Palette className="w-4 h-4" />
          Cores e Texturas
        </button>
      </div>

      {activeSection === 'projects' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Projetos de Envelopamento</h3>
            {!isCreatingProject && (
              <button
                onClick={() => setIsCreatingProject(true)}
                className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <Plus className="w-5 h-5" />
                Adicionar
              </button>
            )}
          </div>

          {isCreatingProject && (
            <div className="bg-purple-50 rounded-xl p-6 mb-6">
              <h4 className="font-semibold text-slate-900 mb-4">
                {editingProject ? 'Editar Projeto' : 'Novo Projeto'}
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Título *</label>
                  <input
                    type="text"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ex: Cozinha - Mármore Branco"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Categoria</label>
                  <select
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Selecione</option>
                    <option value="Móveis">Móveis</option>
                    <option value="Paredes">Paredes</option>
                    <option value="Cozinha">Cozinha</option>
                    <option value="Banheiro">Banheiro</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Imagem *</label>
                  <input
                    ref={projectFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleProjectFileSelect}
                    className="hidden"
                  />
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={projectForm.image_url}
                      onChange={(e) => setProjectForm({ ...projectForm, image_url: e.target.value })}
                      className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="URL ou faça upload"
                      disabled={uploadingProject}
                    />
                    <button
                      type="button"
                      onClick={() => projectFileInputRef.current?.click()}
                      disabled={uploadingProject}
                      className="p-2 bg-purple-500 hover:bg-purple-600 disabled:bg-purple-300 rounded-lg transition-colors"
                    >
                      {uploadingProject ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Upload className="w-5 h-5 text-white" />
                      )}
                    </button>
                  </div>
                  {uploadingProject && (
                    <p className="text-sm text-amber-600 mt-1">Enviando para o servidor...</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Descrição</label>
                  <textarea
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    rows={3}
                    placeholder="Descreva o projeto..."
                  />
                </div>
              </div>

              {projectForm.image_url && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-slate-700 mb-2">Preview:</p>
                  <img
                    src={projectForm.image_url}
                    alt="Preview"
                    className="w-48 h-32 object-cover rounded-lg"
                  />
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSaveProject}
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <Save className="w-5 h-5" />
                  Salvar
                </button>
                <button
                  onClick={resetProjectForm}
                  className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <X className="w-5 h-5" />
                  Cancelar
                </button>
              </div>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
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
                    <span className="absolute top-2 left-2 px-2 py-1 bg-purple-500 text-white text-xs font-medium rounded">
                      {project.category}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-slate-900 mb-1">{project.title}</h4>
                  <p className="text-sm text-slate-500 line-clamp-2">{project.description}</p>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => handleEditProject(project)}
                      className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700"
                    >
                      <Pencil className="w-4 h-4" />
                      Editar
                    </button>
                    <button
                      onClick={() => handleDeleteProject(project.id)}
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
              Nenhum projeto cadastrado.
            </div>
          )}
        </div>
      )}

      {activeSection === 'colors' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Cores e Texturas Disponíveis</h3>
            {!isCreatingColor && (
              <button
                onClick={() => setIsCreatingColor(true)}
                className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <Plus className="w-5 h-5" />
                Adicionar
              </button>
            )}
          </div>

          {isCreatingColor && (
            <div className="bg-purple-50 rounded-xl p-6 mb-6">
              <h4 className="font-semibold text-slate-900 mb-4">
                {editingColor ? 'Editar Cor/Textura' : 'Nova Cor/Textura'}
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nome *</label>
                  <input
                    type="text"
                    value={colorForm.name}
                    onChange={(e) => setColorForm({ ...colorForm, name: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ex: Preto Fosco"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tipo</label>
                  <select
                    value={colorForm.type}
                    onChange={(e) => setColorForm({ ...colorForm, type: e.target.value as 'cor' | 'textura' })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="cor">Cor</option>
                    <option value="textura">Textura</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Cor (HEX)</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={colorForm.hex_color}
                      onChange={(e) => setColorForm({ ...colorForm, hex_color: e.target.value })}
                      className="w-12 h-10 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={colorForm.hex_color}
                      onChange={(e) => setColorForm({ ...colorForm, hex_color: e.target.value })}
                      className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="#000000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Imagem (opcional - para texturas)
                  </label>
                  <input
                    ref={colorFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleColorFileSelect}
                    className="hidden"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={colorForm.image_url}
                      onChange={(e) => setColorForm({ ...colorForm, image_url: e.target.value })}
                      className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="URL ou faça upload"
                      disabled={uploadingColor}
                    />
                    <button
                      type="button"
                      onClick={() => colorFileInputRef.current?.click()}
                      disabled={uploadingColor}
                      className="p-2 bg-purple-500 hover:bg-purple-600 disabled:bg-purple-300 rounded-lg transition-colors"
                    >
                      {uploadingColor ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Upload className="w-5 h-5 text-white" />
                      )}
                    </button>
                  </div>
                  {colorForm.image_url && (
                    <button
                      onClick={() => setColorForm({ ...colorForm, image_url: '' })}
                      className="text-sm text-red-500 hover:text-red-600 mt-1"
                    >
                      Remover imagem
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-sm font-medium text-slate-700 mb-2">Preview:</p>
                <div
                  className="w-20 h-20 rounded-lg border-2 border-slate-300"
                  style={{
                    backgroundColor: colorForm.hex_color,
                    backgroundImage: colorForm.image_url ? `url(${colorForm.image_url})` : undefined,
                    backgroundSize: 'cover'
                  }}
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSaveColor}
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <Save className="w-5 h-5" />
                  Salvar
                </button>
                <button
                  onClick={resetColorForm}
                  className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <X className="w-5 h-5" />
                  Cancelar
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {colors.map((color) => (
              <div
                key={color.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div
                  className="aspect-square"
                  style={{
                    backgroundColor: color.hex_color,
                    backgroundImage: color.image_url ? `url(${color.image_url})` : undefined,
                    backgroundSize: 'cover'
                  }}
                />
                <div className="p-3">
                  <p className="font-medium text-slate-900 text-sm truncate">{color.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{color.type}</p>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => handleEditColor(color)}
                      className="text-xs text-purple-600 hover:text-purple-700"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDeleteColor(color.id)}
                      className="text-xs text-red-600 hover:text-red-700"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {colors.length === 0 && (
            <div className="text-center py-12 text-slate-500">
              Nenhuma cor/textura cadastrada.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
