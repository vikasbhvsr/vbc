/**
 * Sends a GTM dataLayer event for every phone and WhatsApp click:
 * phone_click | whatsapp_click, with phone_number, studio, link_location and link_text.
 */
const studioByPhoneNumber: Record<string, string> = {
  '919726011321': 'Naranpura',
  '919081011321': 'New Ranip',
  '919825411321': 'Deepa (bridal)',
};

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

const phoneNumberOf = (link: HTMLAnchorElement, isPhoneLink: boolean) =>
  (isPhoneLink ? link.href.slice('tel:'.length) : new URL(link.href).pathname).replace(/\D/g, '');

const locationOf = (link: HTMLAnchorElement) =>
  link.closest<HTMLElement>('[data-area]')?.dataset.area ?? link.closest('section[id]')?.id ?? 'page';

document.addEventListener(
  'click',
  (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="tel:"], a[href*="wa.me/"]');
    if (!link) return;
    const isPhoneLink = link.href.startsWith('tel:');
    const phoneNumber = phoneNumberOf(link, isPhoneLink);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: isPhoneLink ? 'phone_click' : 'whatsapp_click',
      phone_number: `+${phoneNumber}`,
      studio: studioByPhoneNumber[phoneNumber] ?? 'unknown',
      link_location: locationOf(link),
      link_text: link.innerText.replace(/\s+/g, ' ').trim().slice(0, 100),
    });
  },
  { capture: true },
);
export {};
