import { useRef } from 'react';
import { addLayoutAnimation, gsap, useGSAP } from '../../lib/gsap';
import { SERVICES } from '../../data/services';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import SceneTransition from '../../components/SceneTransition/SceneTransition';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import { createServicesGallery } from '../../animations/servicesAnimations';
import './Services.css';

/** Scène 05 — Les prestations, en galerie horizontale. */
export default function Services() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const animate = () => createServicesGallery(rootRef.current);
      addLayoutAnimation(mm, { wide: animate, narrow: animate });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="services" id="services" data-scene="5" aria-labelledby="services-title">
      <div className="services__intro container">
        <SectionHeading
          id="services-title"
          label="03 / Prestations"
          lines={['Trois types', 'de sites.']}
        />
        <p className="services__note">
          Un site pour présenter votre activité, pour publier régulièrement ou pour vendre en ligne. Je peux aussi
          développer l’interface d’administration pour le modifier vous-même.
        </p>
      </div>

      <div className="services__stage">
        <ol className="services__track">
          {SERVICES.map((service) => (
            <li key={service.id} className="services__slide" data-tint={service.tint}>
              <span className="services__ghost" aria-hidden="true">
                {service.number}
              </span>
              <ServiceCard service={service} />
            </li>
          ))}
        </ol>
      </div>
      <SceneTransition variant="arcs" colors={['#b59bfa', '#141417']} />
    </section>
  );
}
