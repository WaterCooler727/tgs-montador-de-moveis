import { useState, useEffect } from 'react';
import { getData } from './api';

export interface SiteSettings {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  working_hours: string;
  working_days: string;
}

export const defaultSettings: SiteSettings = {
  phone: '(11) 99529-6723',
  whatsapp: '5511995296723',
  email: 'contato@tgsmontador.com.br',
  address: 'São Paulo e Região Metropolitana',
  working_hours: '08:00 às 18:00',
  working_days: 'Segunda a Sábado'
};

export function useSettings(): SiteSettings {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);

  useEffect(() => {
    getData<SiteSettings>('settings').then(data => {
      if (data) setSettings({ ...defaultSettings, ...data });
    }).catch(console.error);
  }, []);

  return settings;
}
