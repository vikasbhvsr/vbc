/** Shared Motion helpers. Everything is skipped under prefers-reduced-motion. */
import { animate } from 'motion';

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ease = [0.2, 0.8, 0.2, 1] as const;

interface Hooks {
  opening?: (d: HTMLDetailsElement) => unknown;
  closing?: (d: HTMLDetailsElement) => unknown;
  onOpen?: (d: HTMLDetailsElement) => void;
  onClose?: (d: HTMLDetailsElement) => void;
}

/**
 * Wrap a <details> so it animates both ways. Without JS it still opens and closes natively.
 */
export function disclosure(d: HTMLDetailsElement, hooks: Hooks = {}) {
  const summary = d.querySelector<HTMLElement>(':scope > summary')!;
  const open = async () => {
    if (d.open) return;
    d.open = true;
    summary.setAttribute('aria-expanded', 'true');
    hooks.onOpen?.(d);
    if (!reduced()) await hooks.opening?.(d);
  };
  const close = async (focus = false) => {
    if (!d.open || d.dataset.closing) return;
    d.dataset.closing = '';
    summary.setAttribute('aria-expanded', 'false');
    if (!reduced()) await hooks.closing?.(d);
    d.open = false;
    delete d.dataset.closing;
    hooks.onClose?.(d);
    if (focus) summary.focus();
  };
  summary.setAttribute('aria-expanded', 'false');
  summary.addEventListener('click', (e) => {
    e.preventDefault();
    d.open ? close() : open();
  });
  return { open, close, el: d };
}

/** Fade an element up into place. */
export const fadeUp = (el: Element | Element[] | NodeListOf<Element>, y = 8, duration = 0.5) =>
  reduced() ? Promise.resolve() : animate(el as Element, { opacity: [0, 1], y: [y, 0] }, { duration, ease });
