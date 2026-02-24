import { useState, useEffect } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { getData } from '../lib/api';

// Tipo para FAQ
interface FAQItem {
  id: string;
  question: string;
  answer: string;
  order_index: number;
  created_at: string;
}

const defaultFaqs: FAQItem[] = [
  {
    id: '1',
    question: 'Qual é a área de atendimento?',
    answer: 'Atendo toda a região de São Paulo e grande São Paulo, incluindo cidades como Guarulhos, Santo André, São Bernardo, Osasco, Diadema, entre outras.',
    order_index: 0,
    created_at: ''
  },
  {
    id: '2',
    question: 'Como funciona o orçamento?',
    answer: 'O orçamento é feito de forma personalizada via WhatsApp. Você me informa o tipo de móvel, marca/modelo e sua localização, e eu retorno rapidamente com o valor e disponibilidade.',
    order_index: 1,
    created_at: ''
  },
  {
    id: '3',
    question: 'Quanto tempo leva a montagem?',
    answer: 'O tempo varia de acordo com o tipo e complexidade do móvel. Em média, um guarda-roupa leva de 3 a 5 horas, uma cozinha completa pode levar 1 a 2 dias. Informo o tempo estimado no orçamento.',
    order_index: 2,
    created_at: ''
  },
  {
    id: '4',
    question: 'Vocês trabalham com quais marcas?',
    answer: 'Trabalho com todas as marcas do mercado: Madesa, Móveis Bechara, Notável, Politorno, Henn, Leroy Merlin, Tok&Stok, MDF, e qualquer móvel planejado ou de loja.',
    order_index: 3,
    created_at: ''
  },
  {
    id: '5',
    question: 'Os móveis têm garantia após a montagem?',
    answer: 'Sim! Todos os serviços têm garantia de montagem. Se houver qualquer problema relacionado à montagem, retorno sem custo adicional para corrigir.',
    order_index: 4,
    created_at: ''
  },
  {
    id: '6',
    question: 'Preciso fornecer as ferramentas?',
    answer: 'Não! Levo todas as ferramentas profissionais necessárias para a montagem. Você não precisa se preocupar com nada.',
    order_index: 5,
    created_at: ''
  },
  {
    id: '7',
    question: 'Como é feito o pagamento?',
    answer: 'Aceito pagamento em dinheiro, PIX ou cartão de débito/crédito. O pagamento é feito após a conclusão do serviço e sua aprovação.',
    order_index: 6,
    created_at: ''
  },
  {
    id: '8',
    question: 'E se faltar alguma peça do móvel?',
    answer: 'Antes de iniciar a montagem, faço a conferência de todas as peças. Se identificar algo faltando, oriento sobre o procedimento para solicitar a peça ao fabricante.',
    order_index: 7,
    created_at: ''
  },
  {
    id: '9',
    question: 'Atende em finais de semana?',
    answer: 'Sim! Atendo de segunda a sábado, das 8h às 18h. Domingos e feriados podem ser agendados mediante consulta de disponibilidade.',
    order_index: 8,
    created_at: ''
  },
  {
    id: '10',
    question: 'Faz desmontagem para mudança?',
    answer: 'Sim! Realizo serviço de desmontagem cuidadosa de móveis para mudanças, com organização e identificação das peças para facilitar a remontagem.',
    order_index: 9,
    created_at: ''
  }
];

export default function FAQ() {
  const [faqs, setFaqs] = useState<FAQItem[]>(defaultFaqs);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    loadFaqs();
  }, []);

  const loadFaqs = async () => {
    const data = await getData<FAQItem[]>('faqs');
    if (data && data.length > 0) setFaqs(data);
  };

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6">
            <HelpCircle className="w-8 h-8 text-amber-600" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-slate-600">
            Tire suas dúvidas sobre o serviço de montagem de móveis
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200 hover:border-amber-300 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-100 transition-colors"
              >
                <span className="font-semibold text-slate-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-amber-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200">
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            Ainda tem dúvidas?
          </h3>
          <p className="text-slate-600 mb-4">
            Entre em contato pelo WhatsApp e terei prazer em ajudar!
          </p>
          <button
            onClick={() => {
              window.open('https://wa.me/5511995296723?text=Olá! Tenho algumas dúvidas sobre montagem de móveis.', '_blank');
            }}
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
          >
            Falar no WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
