/**
 * Scroll reveals. Elements marked `data-reveal` fade up once when they enter the viewport;
 * `data-reveal="stagger"` does the same to each child in turn.
 * Base.astro adds `.reveal` to <html> early (and removes it if this never runs).
 */
import { animate, inView, stagger } from 'motion';
import { ease, reduced } from './motion';

const root = document.documentElement;
if (reduced() || !root.classList.contains('reveal')) {
  // Reduced motion, or the 2.5 s fallback already showed everything: don't hide it again.
  root.classList.remove('reveal');
} else {
  root.classList.add('reveal-live');
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    inView(
      el,
      () => {
        const targets = el.dataset.reveal === 'stagger' ? [...el.children] : [el];
        animate(targets, { opacity: [0, 1], y: [24, 0] }, { duration: 0.7, ease, delay: stagger(0.07) }).then(() =>
          targets.forEach((t) => t.setAttribute('data-shown', '')),
        );
      },
      { margin: '0px 0px -10% 0px' },
    );
  });
}
