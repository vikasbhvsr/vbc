import { animate, inView, stagger } from 'motion';
import { ease, prefersReducedMotion } from './motion';

const html = document.documentElement;
const fallbackAlreadyShowedContent = !html.classList.contains('reveal');

if (prefersReducedMotion() || fallbackAlreadyShowedContent) {
  html.classList.remove('reveal');
} else {
  html.classList.add('reveal-live');
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((section) => {
    inView(
      section,
      () => {
        const revealTargets = section.dataset.reveal === 'stagger' ? [...section.children] : [section];
        animate(revealTargets, { opacity: [0, 1], y: [24, 0] }, { duration: 0.7, ease, delay: stagger(0.07) }).then(() =>
          revealTargets.forEach((target) => target.setAttribute('data-shown', '')),
        );
      },
      { margin: '0px 0px -10% 0px' },
    );
  });
}
