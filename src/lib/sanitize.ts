export function sanitizeText(input: string): string {
  if (!input || typeof input !== 'string') return '';

  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim();
}

export function sanitizeUrl(url: string): string {
  if (!url || typeof url !== 'string') return '';

  const trimmed = url.trim();

  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return '';
  }

  if (trimmed.toLowerCase().includes('javascript:') ||
      trimmed.toLowerCase().includes('data:text/html')) {
    return '';
  }

  return trimmed;
}

export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function sanitizePhone(phone: string): string {
  if (!phone || typeof phone !== 'string') return '';
  return phone.replace(/[^\d+\-() ]/g, '').trim();
}

export function limitLength(input: string, maxLength: number): string {
  if (!input || typeof input !== 'string') return '';
  return input.slice(0, maxLength);
}

export function sanitizeFormData<T extends Record<string, string>>(
  data: T,
  config: { [K in keyof T]?: 'text' | 'url' | 'phone' | 'email' }
): T {
  const sanitized = { ...data };

  for (const key in config) {
    const value = data[key];
    const type = config[key];

    switch (type) {
      case 'url':
        sanitized[key] = sanitizeUrl(value) as T[typeof key];
        break;
      case 'phone':
        sanitized[key] = sanitizePhone(value) as T[typeof key];
        break;
      case 'text':
      default:
        sanitized[key] = sanitizeText(value) as T[typeof key];
        break;
    }
  }

  return sanitized;
}
