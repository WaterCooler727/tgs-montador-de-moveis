import { useState, useEffect } from 'react';
import { Save, Phone, MapPin, Clock, Mail } from 'lucide-react';
import { sanitizeText, sanitizePhone, isValidEmail } from '../../lib/sanitize';
import { getData, setData } from '../../lib/api';

interface SiteSettings {
  id: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  working_hours: string;
  working_days: string;
}

const defaultSettings: SiteSettings = {
  id: '1',
  phone: '(11) 99529-6723',
  whatsapp: '5511995296723',
  email: 'contato@tgsmontador.com.br',
  address: 'São Paulo e Região Metropolitana',
  working_hours: '08:00 às 18:00',
  working_days: 'Segunda a Sábado'
};

export default function AdminSettings() {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const data = await getData<SiteSettings>('settings');
    if (data) setSettings(data);
    setLoading(false);
  };

  const handleSave = async () => {
    if (settings.email && !isValidEmail(settings.email)) {
      alert('Email inválido');
      return;
    }

    setSaving(true);

    const sanitizedSettings: SiteSettings = {
      id: settings.id,
      phone: sanitizePhone(settings.phone),
      whatsapp: settings.whatsapp.replace(/\D/g, ''),
      email: settings.email.trim().toLowerCase(),
      address: sanitizeText(settings.address),
      working_hours: sanitizeText(settings.working_hours),
      working_days: sanitizeText(settings.working_days)
    };

    try {
      await setData('settings', sanitizedSettings);
      setSettings(sanitizedSettings);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert('Erro ao salvar: ' + (err instanceof Error ? err.message : 'Tente novamente.'));
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field: keyof SiteSettings, value: string) => {
    setSettings({ ...settings, [field]: value });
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
        <h2 className="text-xl font-bold text-slate-900">Configurações de Atendimento</h2>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-50 rounded-xl p-6">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5 text-amber-600" />
            Informações de Contato
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Telefone (exibição)
              </label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="(11) 99999-9999"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                WhatsApp (só números com DDD e país)
              </label>
              <input
                type="text"
                value={settings.whatsapp}
                onChange={(e) => handleChange('whatsapp', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="5511999999999"
              />
              <p className="text-xs text-slate-500 mt-1">
                Formato: 55 + DDD + número (ex: 5511999999999)
              </p>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="seu@email.com"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-50 rounded-xl p-6">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-amber-600" />
            Área de Atendimento
          </h3>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Região de atendimento
            </label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Ex: São Paulo e Região Metropolitana"
            />
          </div>
        </div>

        <div className="bg-slate-50 rounded-xl p-6">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600" />
            Horário de Funcionamento
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Dias de atendimento
              </label>
              <input
                type="text"
                value={settings.working_days}
                onChange={(e) => handleChange('working_days', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Ex: Segunda a Sábado"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Horário
              </label>
              <input
                type="text"
                value={settings.working_hours}
                onChange={(e) => handleChange('working_hours', e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Ex: 08:00 às 18:00"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            {saving ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Salvando...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Salvar Configurações
              </>
            )}
          </button>

          {saved && (
            <span className="text-green-600 font-medium">
              Configurações salvas com sucesso!
            </span>
          )}
        </div>
      </div>

      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <h4 className="font-medium text-blue-900 mb-2 flex items-center gap-2">
          <Mail className="w-5 h-5" />
          Informação Importante
        </h4>
        <p className="text-sm text-blue-700">
          As alterações feitas aqui serão refletidas em todo o site, incluindo a seção de contato,
          o botão flutuante do WhatsApp e o rodapé. Certifique-se de que o número do WhatsApp
          está no formato correto (55 + DDD + número).
        </p>
      </div>
    </div>
  );
}
