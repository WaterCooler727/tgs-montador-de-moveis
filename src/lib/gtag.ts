declare function gtag(...args: unknown[]): void;

export function trackWhatsAppConversion() {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'conversion', {
      send_to: 'AW-17719934698',
      event_category: 'contato',
      event_label: 'whatsapp_click'
    });
  }
}

export function trackPhoneConversion() {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'conversion', {
      send_to: 'AW-17719934698',
      event_category: 'contato',
      event_label: 'phone_click'
    });
  }
}
