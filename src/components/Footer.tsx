import { Wrench, Home } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {/* Link discreto para admin - clicando no ícone */}
              <a
                href="/login"
                className="hover:text-amber-300 transition-colors"
                title="Área restrita"
              >
                <Wrench className="w-6 h-6 text-amber-400" />
              </a>
              <span className="text-xl font-bold">TGS Montador de Móveis</span>
            </div>
            <span className="text-slate-600">|</span>
            <a
              href="/envelopamento"
              className="flex items-center gap-2 text-slate-400 hover:text-purple-400 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span className="text-sm font-medium">Envelopamento</span>
            </a>
          </div>

          <div className="text-center md:text-right text-slate-400">
            <p className="text-sm">
              © {new Date().getFullYear()} TGS Montador de Móveis. Todos os direitos reservados.
            </p>
            <p className="text-sm mt-1">
              Montagem profissional de móveis em São Paulo e região
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
