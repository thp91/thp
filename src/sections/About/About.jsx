import { useRef } from 'react';
import { addLayoutAnimation, gsap, useGSAP } from '../../lib/gsap';
import { EXPERIENCES } from '../../data/experience';
import Education from './Education';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import SceneTransition from '../../components/SceneTransition/SceneTransition';
import { createAboutTimeline } from '../../animations/aboutAnimations';
import './About.css';

/** Scène 06 — Qui va créer mon site ? */
export default function About() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      addLayoutAnimation(mm, {
        wide: () => createAboutTimeline(rootRef.current, { wide: true }),
        narrow: () => createAboutTimeline(rootRef.current),
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="about"
      id="a-propos"
      data-scene="6"
      aria-labelledby="about-title"
    >
      <div className="about__inner container">
        <SectionHeading
          id="about-title"
          theme="dark"
          label="04 / À propos"
          lines={['+7 années', 'd’expérience.']}
          accentIndex={0}
        />

        <div className="about__intro">
          <p>
            Je suis Théophile Mazaud, développeur web indépendant, formé au design puis au développement.
          </p>
          <p>
            J’ai travaillé avec des équipes spécialisées dans la création de sites. Aujourd’hui, je travaille
            directement avec vous, de la première idée à la mise en ligne.
          </p>
          <p>
            Je développe aussi des interfaces d’administration, pour modifier vous-même vos textes, vos photos
            et vos produits.
          </p>
        </div>

        <div className="about__timeline">
          <p className="about__timeline-label label">Parcours professionnel</p>
          <span className="about__axis" aria-hidden="true">
            <span className="about__axis-fill" />
          </span>
          <ol className="about__list">
            {EXPERIENCES.map((experience) => (
              <li key={experience.id} className="about__item">
                <span className="about__marker" aria-hidden="true" />
                <span className="about__number label">{experience.number}</span>
                <span className="about__body">
                  <span className="about__name">
                    <span className="about__name-outline" aria-hidden="true">
                      {experience.name}
                    </span>
                    <span className="about__name-fill">{experience.name}</span>
                  </span>
                  {experience.role && <span className="about__role">{experience.role}</span>}
                </span>
                {experience.url && (
                  <a
                    className="about__link"
                    href={experience.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Site de ${experience.name} (nouvel onglet)`}
                  >
                    ↗
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>

        <Education />
      </div>
      <SceneTransition variant="tiles" colors={['#b59bfa', '#faf8f3', '#ff6c5c', '#faf8f3']} />
    </section>
  );
}
