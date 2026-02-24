import { MessageCircle } from 'lucide-react';
import { useSettings } from '../lib/useSettings';
import { trackWhatsAppConversion } from '../lib/gtag';

export default function WhatsAppButton() {
  const settings = useSettings();

  const handleClick = () => {
    trackWhatsAppConversion();
    window.open(
      `https://wa.me/${settings.whatsapp}?text=Olá! Gostaria de solicitar um orçamento para montagem de móveis.`,
      '_blank'
    );
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Falar no WhatsApp"
    >
      <div className="relative">
        {/* Pulsing ring animation */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>

        {/* Main button */}
        <div className="relative bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110">
          <MessageCircle className="w-7 h-7" />
        </div>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-lg whitespace-nowrap shadow-xl">
          Fale comigo no WhatsApp
          <div className="absolute top-full right-6 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-slate-900"></div>
        </div>
      </div>
    </button>
  );
}
