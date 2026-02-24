import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Save, X, Star } from 'lucide-react';
import { sanitizeText } from '../../lib/sanitize';
import { getData, setData } from '../../lib/api';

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
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Carlos Oliveira',
    location: 'Guarulhos - SP',
    rating: 5,
    text: 'Contratei o Tiago para montar toda a cozinha planejada. Trabalho impecável! Muito atencioso e prestativo. Com certeza vou chamar novamente.',
    service: 'Cozinha Completa',
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Ana Paula',
    location: 'Santo André - SP',
    rating: 5,
    text: 'Profissional nota 10! Montou os móveis do quarto do bebê com muito cuidado. Preço justo e trabalho de qualidade. Já indiquei para várias amigas.',
    service: 'Quarto Infantil',
    created_at: new Date().toISOString()
  }
];

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<Testimonial | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    rating: 5,
    text: '',
    service: ''
  });

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    const data = await getData<Testimonial[]>('testimonials');
    setTestimonials(data && data.length > 0 ? data : defaultTestimonials);
    setLoading(false);
  };

  const saveTestimonials = async (data: Testimonial[]) => {
    await setData('testimonials', data);
  };

  const handleSave = async () => {
    if (!formData.name || !formData.text) return;

    const sanitizedData = {
      name: sanitizeText(formData.name),
      location: sanitizeText(formData.location),
      rating: Math.min(5, Math.max(1, formData.rating)),
      text: sanitizeText(formData.text),
      service: sanitizeText(formData.service)
    };

    const newItem: Testimonial = {
      id: editingItem?.id || Date.now().toString(),
      ...sanitizedData,
      created_at: editingItem?.created_at || new Date().toISOString()
    };

    let updated: Testimonial[];
    if (editingItem) {
      updated = testimonials.map(t => t.id === editingItem.id ? newItem : t);
    } else {
      updated = [newItem, ...testimonials];
    }

    try {
      await saveTestimonials(updated);
      setTestimonials(updated);
      resetForm();
    } catch (err) {
      alert('Erro ao salvar: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este depoimento?')) return;

    const updated = testimonials.filter(t => t.id !== id);
    try {
      await saveTestimonials(updated);
      setTestimonials(updated);
    } catch (err) {
      alert('Erro ao excluir: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleEdit = (item: Testimonial) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      location: item.location,
      rating: item.rating,
      text: item.text,
      service: item.service
    });
    setIsCreating(true);
  };

  const resetForm = () => {
    setFormData({ name: '', location: '', rating: 5, text: '', service: '' });
    setEditingItem(null);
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
        <h2 className="text-xl font-bold text-slate-900">Depoimentos de Clientes</h2>
        {!isCreating && (
          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus className="w-5 h-5" />
            Adicionar Depoimento
          </button>
        )}
      </div>

      {isCreating && (
        <div className="bg-slate-50 rounded-xl p-6 mb-6">
          <h3 className="font-semibold text-slate-900 mb-4">
            {editingItem ? 'Editar Depoimento' : 'Novo Depoimento'}
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nome do Cliente *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Ex: Maria Silva"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Localização
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Ex: São Paulo - SP"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Serviço Prestado
              </label>
              <input
                type="text"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Ex: Guarda-roupa Planejado"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Avaliação
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: star })}
                    className="p-1"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= formData.rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Depoimento *
              </label>
              <textarea
                value={formData.text}
                onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                rows={4}
                placeholder="O que o cliente disse sobre o serviço..."
              />
            </div>
          </div>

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

      <div className="space-y-4">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-slate-900">{item.name}</span>
                  <span className="text-sm text-slate-500">•</span>
                  <span className="text-sm text-slate-500">{item.location}</span>
                </div>
                <div className="flex gap-0.5 mb-2">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm italic">"{item.text}"</p>
                {item.service && (
                  <span className="inline-block mt-2 px-2 py-1 bg-amber-50 text-amber-700 rounded text-xs">
                    {item.service}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {testimonials.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          Nenhum depoimento cadastrado.
        </div>
      )}
    </div>
  );
}
