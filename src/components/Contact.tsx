import { MessageCircle, Phone, MapPin, Clock } from 'lucide-react';
import { useSettings } from '../lib/useSettings';
import { trackWhatsAppConversion } from '../lib/gtag';

export default function Contact() {
  const settings = useSettings();

  const handleWhatsAppClick = () => {
    trackWhatsAppConversion();
    window.open(`https://wa.me/${settings.whatsapp}?text=Olá! Gostaria de solicitar um orçamento para montagem de móveis.`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Solicite seu Orçamento
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Entre em contato pelo WhatsApp para agendar seu serviço e receber um orçamento personalizado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Informações de Contato
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Telefone</h4>
                  <p className="text-slate-600">{settings.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Área de Atendimento</h4>
                  <p className="text-slate-600">{settings.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Horário de Atendimento</h4>
                  <p className="text-slate-600">{settings.working_days}: {settings.working_hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-amber-50 rounded-xl border border-amber-200">
              <h4 className="font-semibold text-slate-900 mb-2">Atendimento Rápido</h4>
              <p className="text-slate-600 text-sm">
                Respondo todas as mensagens em até 1 hora durante o horário comercial. Valores e disponibilidade são informados rapidamente!
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-xl p-8 md:p-10 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Agende Agora pelo WhatsApp
            </h3>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Clique no botão abaixo para iniciar uma conversa comigo. Vou te ajudar com todas as informações sobre valores, disponibilidade e agendamento do seu serviço.
            </p>

            <button
              onClick={handleWhatsAppClick}
              className="w-full group bg-green-500 hover:bg-green-600 text-white px-8 py-5 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-6 h-6" />
              Falar no WhatsApp
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>

            <div className="mt-8 pt-8 border-t border-white/10">
              <h4 className="font-semibold mb-4">O que informar no WhatsApp:</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span>Tipo de móvel a ser montado</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span>Marca e modelo (se souber)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span>Localização do serviço</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span>Data desejada para a montagem</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
