import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import './SceneTransition.css';

const TILE_COUNT = 24;
/** Ordre d'apparition des tuiles : mélangé, mais toujours le même. */
const tileOrder = (index) => (index * 7) % TILE_COUNT;

/**
 * Passage d'un fond à l'autre, en dernier enfant de la section qui se termine
 * (elle en hérite la couleur). La couleur suivante arrive par la forme :
 * - `arcs`  : les courbes du logo montent, une couche par couleur ;
 * - `tiles` : les blocs de la grille remplissent l'écran.
 * `colors` : la dernière est celle de la section suivante.
 */
export default function SceneTransition({ variant, colors }) {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(rootRef.current);
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top bottom',
            // La section suivante, de la même couleur, entre déjà par le bas
            end: 'bottom 60%',
            scrub: true,
            refreshPriority: -1,
          },
        });

        // Chaque couche part après la précédente et couvre tout à l'arrivée
        q('.scene-transition__arc').forEach((arc, index, arcs) => {
          const at = (index / arcs.length) * 0.5;
          // Le dôme monte, puis s'aplatit en touchant le haut : son sommet n'est jamais coupé
          tl.fromTo(
            arc,
            { clipPath: 'ellipse(55% 0% at 50% 100%)' },
            {
              keyframes: [
                { clipPath: 'ellipse(80% 75% at 50% 100%)', duration: (1 - at) * 0.65 },
                { clipPath: 'ellipse(600% 101% at 50% 100%)', duration: (1 - at) * 0.35, ease: 'power2.in' },
              ],
            },
            at,
          );
        });

        q('.scene-transition__tile').forEach((tile, index) => {
          const at = (tileOrder(index) / TILE_COUNT) * 0.6;
          tl.fromTo(
            tile,
            { scale: 0, rotation: -25, borderRadius: '50%' },
            { scale: 1.02, rotation: 0, borderRadius: '0%', duration: 0.4, ease: 'power2.out' },
            at,
          ).to(tile, { backgroundColor: colors[colors.length - 1], duration: 0.2 }, at + 0.2);
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={`scene-transition scene-transition--${variant}`} aria-hidden="true">
      {variant === 'arcs'
        ? colors.map((color) => (
            <span key={color} className="scene-transition__arc" data-surface style={{ backgroundColor: color }} />
          ))
        : Array.from({ length: TILE_COUNT }, (_, index) => (
            <span
              key={index}
              className="scene-transition__tile"
              data-surface
              style={{ backgroundColor: colors[index % colors.length] }}
            />
          ))}
    </div>
  );
}
