/**
 * Pushes a dataLayer event for every phone and WhatsApp click, for GTM:
 *   event: 'phone_click' | 'whatsapp_click'
 *   phone_number: digits clicked, e.g. '+919726011321'
 *   studio: 'Naranpura' | 'New Ranip' | 'Deepa (bridal)'
 *   link_location: where on the page, e.g. 'header_chooser', 'mobile_menu', 'closing_band', 'services'
 */
const studios: Record<string, string> = {
  '919726011321': 'Naranpura',
  '919081011321': 'New Ranip',
  '919825411321': 'Deepa (bridal)',
};

type DL = { push: (o: Record<string, unknown>) => void };

document.addEventListener(
  'click',
  (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="tel:"], a[href*="wa.me/"]');
    if (!a) return;
    const isTel = a.href.startsWith('tel:');
    const digits = (isTel ? a.href.slice(4) : new URL(a.href).pathname.slice(1)).replace(/\D/g, '');
    const area = a.closest<HTMLElement>('[data-area]')?.dataset.area ?? a.closest('section[id]')?.id ?? 'page';
    const w = window as unknown as { dataLayer?: DL };
    (w.dataLayer ??= [] as unknown as DL).push({
      event: isTel ? 'phone_click' : 'whatsapp_click',
      phone_number: `+${digits}`,
      studio: studios[digits] ?? 'unknown',
      link_location: area,
      link_text: a.innerText?.replace(/\s+/g, ' ').trim().slice(0, 100),
    });
  },
  { capture: true },
);
