/**
 * GTM dataLayer events:
 * - phone_click | whatsapp_click: phone_number, studio, link_location, link_text
 * - service_link_click: category ('all' or a /services/ section id), link_location, link_text
 * - write_review_click: category (studio id), link_location, link_text
 * - moment_select (pushed from Moments.astro): moment_id, moment_title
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

const textOf = (link: HTMLAnchorElement) => link.innerText.replace(/\s+/g, ' ').trim().slice(0, 100);

export const pushEvent = (data: Record<string, unknown>) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(data);
};

document.addEventListener(
  'click',
  (event) => {
    const clicked = event.target as Element;

    const contactLink = clicked.closest<HTMLAnchorElement>('a[href^="tel:"], a[href*="wa.me/"]');
    if (contactLink) {
      const isPhoneLink = contactLink.href.startsWith('tel:');
      const phoneNumber = phoneNumberOf(contactLink, isPhoneLink);
      pushEvent({
        event: isPhoneLink ? 'phone_click' : 'whatsapp_click',
        phone_number: `+${phoneNumber}`,
        studio: studioByPhoneNumber[phoneNumber] ?? 'unknown',
        link_location: locationOf(contactLink),
        link_text: textOf(contactLink),
      });
      return;
    }

    const trackedLink = clicked.closest<HTMLAnchorElement>('a[data-track]');
    if (trackedLink) {
      pushEvent({
        event: trackedLink.dataset.track,
        category: trackedLink.dataset.trackCategory,
        link_location: locationOf(trackedLink),
        link_text: textOf(trackedLink),
      });
    }
  },
  { capture: true },
);
