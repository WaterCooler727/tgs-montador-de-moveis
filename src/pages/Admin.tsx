import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  Wrench,
  LogOut,
  FolderOpen,
  MessageSquare,
  HelpCircle,
  Settings,
  Home,
  Car
} from 'lucide-react';
import AdminProjects from '../components/admin/AdminProjects';
import AdminTestimonials from '../components/admin/AdminTestimonials';
import AdminFAQ from '../components/admin/AdminFAQ';
import AdminSettings from '../components/admin/AdminSettings';
import AdminWrap from '../components/admin/AdminWrap';

type TabType = 'projects' | 'testimonials' | 'faq' | 'settings' | 'wrap';

export default function Admin() {
  const { signOut, user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('projects');

  const tabs = [
    { id: 'projects' as TabType, label: 'Projetos', icon: FolderOpen },
    { id: 'testimonials' as TabType, label: 'Depoimentos', icon: MessageSquare },
    { id: 'faq' as TabType, label: 'FAQ', icon: HelpCircle },
    { id: 'wrap' as TabType, label: 'Envelopamento', icon: Car },
    { id: 'settings' as TabType, label: 'Configurações', icon: Settings },
  ];

  const handleSignOut = async () => {
    await signOut();
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Wrench className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h1 className="font-bold text-slate-900">Painel Admin</h1>
                <p className="text-xs text-slate-500">{user?.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="/"
                className="flex items-center gap-2 text-slate-600 hover:text-amber-600 transition-colors"
              >
                <Home className="w-5 h-5" />
                <span className="hidden sm:inline">Ver Site</span>
              </a>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 text-slate-600 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-amber-600 bg-amber-50 border-b-2 border-amber-500'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          {activeTab === 'projects' && <AdminProjects />}
          {activeTab === 'testimonials' && <AdminTestimonials />}
          {activeTab === 'faq' && <AdminFAQ />}
          {activeTab === 'wrap' && <AdminWrap />}
          {activeTab === 'settings' && <AdminSettings />}
        </div>
      </div>
    </div>
  );
}