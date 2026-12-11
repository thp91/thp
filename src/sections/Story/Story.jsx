import { LAYOUT_QUERIES } from '../../lib/gsap';
import useMediaQuery from '../../hooks/useMediaQuery';
import StoryStage from './StoryStage';
import StoryFlow from './StoryFlow';

/**
 * Le logo qui se transforme en site, en deux scènes épinglées séparées par « À propos » :
 * - `intro` : accueil, puis DESIGN × CODE ;
 * - `build` : le logo devient une grille, puis un site, sur ordinateur et mobile.
 * Composées pour le paysage (desktop, tablette) ou le portrait (mobile).
 * Animations réduites ou téléphone à l'horizontale : les mêmes contenus en sections classiques.
 */
export default function Story({ part }) {
  const wide = useMediaQuery(LAYOUT_QUERIES.wide);
  const reduce = useMediaQuery(LAYOUT_QUERIES.reduce);
  const short = useMediaQuery(LAYOUT_QUERIES.short);
  const layout = wide ? 'landscape' : 'portrait';

  // Conteneur stable : ScrollTrigger enveloppe la scène épinglée, React ne doit pas en dépendre
  return (
    <div className="story-root">
      {reduce || short ? <StoryFlow part={part} /> : <StoryStage key={layout} layout={layout} part={part} />}
    </div>
  );
}
