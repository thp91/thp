import { gsap, ScrollTrigger } from './gsap';

/**
 * Couleur de fond d'une section, calculée à partir du défilement (et non jouée dans le
 * temps) : elle suit le geste dans les deux sens, sans à-coup ni conflit entre tweens.
 * Réservé aux teintes de luminosité proche ; entre clair et sombre → SceneTransition.
 * - `to(color, trigger)` : fond → `color` pendant la course du ScrollTrigger décrit ;
 * - `follow(colors)`     : renvoie un setter (0 → 1) qui parcourt une suite de couleurs.
 * Les étapes s'appliquent dans l'ordre où elles sont déclarées.
 */
export function createSurfaceTrack(root, base) {
  const steps = [];
  let current = '';

  const render = () => {
    const color = steps.reduce((from, step) => {
      const progress = step.progress();
      return progress > 0 ? gsap.utils.interpolate([from, ...step.colors], progress) : from;
    }, base);
    if (color === current) return;
    current = color;
    root.style.backgroundColor = color;
  };

  return {
    to(color, vars) {
      const trigger = ScrollTrigger.create({
        // Mesuré après les scènes épinglées, qui décalent la page
        refreshPriority: vars.containerAnimation ? 0 : -1,
        ...vars,
        onUpdate: render,
        onRefresh: render,
      });
      steps.push({ colors: [color], progress: () => trigger.progress });
    },
    follow(colors) {
      let value = 0;
      steps.push({ colors, progress: () => value });
      return (progress) => {
        value = progress;
        render();
      };
    },
    cleanup: () => root.style.removeProperty('background-color'),
  };
}
