import { animate } from 'motion';

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ease = [0.2, 0.8, 0.2, 1] as const;

interface DisclosureHooks {
  onOpen?: () => void;
  onClose?: () => void;
  opening?: () => unknown;
  closing?: () => unknown;
}

/** Animates a <details> element open and closed. Without JavaScript it still works natively. */
export function disclosure(element: HTMLDetailsElement, hooks: DisclosureHooks = {}) {
  const toggleButton = element.querySelector<HTMLElement>(':scope > summary')!;

  const open = async () => {
    if (element.open) return;
    element.open = true;
    toggleButton.setAttribute('aria-expanded', 'true');
    hooks.onOpen?.();
    if (!prefersReducedMotion()) await hooks.opening?.();
  };

  const close = async (returnFocus = false) => {
    if (!element.open || element.dataset.closing) return;
    element.dataset.closing = '';
    toggleButton.setAttribute('aria-expanded', 'false');
    if (!prefersReducedMotion()) await hooks.closing?.();
    element.open = false;
    delete element.dataset.closing;
    hooks.onClose?.();
    if (returnFocus) toggleButton.focus();
  };

  toggleButton.setAttribute('aria-expanded', 'false');
  toggleButton.addEventListener('click', (event) => {
    event.preventDefault();
    element.open ? close() : open();
  });
  return { open, close, element };
}

export const fadeUp = (element: Element, distance = 8, duration = 0.5) =>
  prefersReducedMotion() ? Promise.resolve() : animate(element, { opacity: [0, 1], y: [distance, 0] }, { duration, ease });
