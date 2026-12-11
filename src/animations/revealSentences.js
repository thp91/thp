import { gsap } from '../lib/gsap';

/**
 * Les phrases d'un texte (<span data-sentence>) apparaissent une à une au défilement :
 * à peine visibles au départ, elles s'allument l'une après l'autre.
 */
export function revealSentences(container, { start = 'top 85%', end = 'bottom 70%' } = {}) {
  if (!container) return null;
  return gsap.fromTo(
    container.querySelectorAll('[data-sentence]'),
    { opacity: 0.12 },
    {
      opacity: 1,
      ease: 'none',
      stagger: 1,
      duration: 1,
      scrollTrigger: { trigger: container, start, end, scrub: 0.6 },
    },
  );
}
