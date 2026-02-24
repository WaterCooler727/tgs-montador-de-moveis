import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Save, X, GripVertical } from 'lucide-react';
import { sanitizeText } from '../../lib/sanitize';
import { getData, setData } from '../../lib/api';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  order_index: number;
  created_at: string;
}

const defaultFAQs: FAQItem[] = [
  {
    id: '1',
    question: 'Qual é a área de atendimento?',
    answer: 'Atendo toda a região de São Paulo e grande São Paulo, incluindo cidades como Guarulhos, Santo André, São Bernardo, Osasco, Diadema, entre outras.',
    order_index: 0,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    question: 'Como funciona o orçamento?',
    answer: 'O orçamento é feito de forma personalizada via WhatsApp. Você me informa o tipo de móvel, marca/modelo e sua localização, e eu retorno rapidamente com o valor e disponibilidade.',
    order_index: 1,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    question: 'Quanto tempo leva a montagem?',
    answer: 'O tempo varia de acordo com o tipo e complexidade do móvel. Em média, um guarda-roupa leva de 3 a 5 horas, uma cozinha completa pode levar 1 a 2 dias. Informo o tempo estimado no orçamento.',
    order_index: 2,
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    question: 'Vocês trabalham com quais marcas?',
    answer: 'Trabalho com todas as marcas do mercado: Madesa, Móveis Bechara, Notável, Politorno, Henn, Leroy Merlin, Tok&Stok, MDF, e qualquer móvel planejado ou de loja.',
    order_index: 3,
    created_at: new Date().toISOString()
  },
  {
    id: '5',
    question: 'Os móveis têm garantia após a montagem?',
    answer: 'Sim! Todos os serviços têm garantia de montagem. Se houver qualquer problema relacionado à montagem, retorno sem custo adicional para corrigir.',
    order_index: 4,
    created_at: new Date().toISOString()
  }
];

export default function AdminFAQ() {
  const [faqs, setFAQs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<FAQItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    question: '',
    answer: ''
  });

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = async () => {
    const data = await getData<FAQItem[]>('faqs');
    setFAQs(data && data.length > 0 ? data : defaultFAQs);
    setLoading(false);
  };

  const saveFAQs = async (data: FAQItem[]) => {
    await setData('faqs', data);
  };

  const handleSave = async () => {
    if (!formData.question || !formData.answer) return;

    const sanitizedData = {
      question: sanitizeText(formData.question),
      answer: sanitizeText(formData.answer)
    };

    const newItem: FAQItem = {
      id: editingItem?.id || Date.now().toString(),
      ...sanitizedData,
      order_index: editingItem?.order_index ?? faqs.length,
      created_at: editingItem?.created_at || new Date().toISOString()
    };

    let updated: FAQItem[];
    if (editingItem) {
      updated = faqs.map(f => f.id === editingItem.id ? newItem : f);
    } else {
      updated = [...faqs, newItem];
    }

    try {
      await saveFAQs(updated);
      setFAQs(updated);
      resetForm();
    } catch (err) {
      alert('Erro ao salvar: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta pergunta?')) return;

    const updated = faqs.filter(f => f.id !== id);
    try {
      await saveFAQs(updated);
      setFAQs(updated);
    } catch (err) {
      alert('Erro ao excluir: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const handleEdit = (item: FAQItem) => {
    setEditingItem(item);
    setFormData({
      question: item.question,
      answer: item.answer
    });
    setIsCreating(true);
  };

  const moveItem = async (index: number, direction: 'up' | 'down') => {
    const newFAQs = [...faqs];
    const newIndex = direction === 'up' ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= faqs.length) return;

    [newFAQs[index], newFAQs[newIndex]] = [newFAQs[newIndex], newFAQs[index]];
    newFAQs.forEach((faq, i) => { faq.order_index = i; });

    try {
      await saveFAQs(newFAQs);
      setFAQs(newFAQs);
    } catch (err) {
      alert('Erro ao reordenar: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    }
  };

  const resetForm = () => {
    setFormData({ question: '', answer: '' });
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
        <h2 className="text-xl font-bold text-slate-900">Perguntas Frequentes</h2>
        {!isCreating && (
          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus className="w-5 h-5" />
            Adicionar Pergunta
          </button>
        )}
      </div>

      {isCreating && (
        <div className="bg-slate-50 rounded-xl p-6 mb-6">
          <h3 className="font-semibold text-slate-900 mb-4">
            {editingItem ? 'Editar Pergunta' : 'Nova Pergunta'}
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Pergunta *
              </label>
              <input
                type="text"
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Ex: Qual é a área de atendimento?"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Resposta *
              </label>
              <textarea
                value={formData.answer}
                onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                rows={4}
                placeholder="Escreva a resposta completa..."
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

      <div className="space-y-3">
        {faqs.map((item, index) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => moveItem(index, 'up')}
                  disabled={index === 0}
                  className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-slate-900 mb-1">{item.question}</h4>
                <p className="text-sm text-slate-600">{item.answer}</p>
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

      {faqs.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          Nenhuma pergunta cadastrada.
        </div>
      )}
    </div>
  );
}
