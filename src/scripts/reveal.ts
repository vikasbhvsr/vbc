import { animate, inView, stagger } from 'motion';
import { ease, prefersReducedMotion } from './motion';

const html = document.documentElement;
const fallbackAlreadyShowedContent = !html.classList.contains('reveal');

if (prefersReducedMotion() || fallbackAlreadyShowedContent) {
  html.classList.remove('reveal');
} else {
  html.classList.add('reveal-live');
  const linkedElement = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  const isAroundLinkedElement = (element: Element) =>
    linkedElement !== null && (element.contains(linkedElement) || linkedElement.contains(element));

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((section) => {
    const revealTargets = section.dataset.reveal === 'stagger' ? [...section.children] : [section];

    // Animating the element a link points to would move it after the browser has scrolled to it.
    if (revealTargets.some(isAroundLinkedElement)) {
      revealTargets.forEach((target) => {
        (target as HTMLElement).style.opacity = '1';
        target.setAttribute('data-shown', '');
      });
      return;
    }

    inView(
      section,
      () => {
        animate(revealTargets, { opacity: [0, 1], y: [24, 0] }, { duration: 0.7, ease, delay: stagger(0.07) }).then(() =>
          revealTargets.forEach((target) => target.setAttribute('data-shown', '')),
        );
      },
      { margin: '0px 0px -10% 0px' },
    );
  });
}
