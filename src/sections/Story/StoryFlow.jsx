import Hero from '../Hero/Hero';
import BrandExperience from '../BrandExperience/BrandExperience';
import WebsiteBuilder from '../WebsiteBuilder/WebsiteBuilder';
import WebsitePreview from '../WebsitePreview/WebsitePreview';

/** Les mêmes scènes en sections classiques, sans animation (préférence « réduire les animations »). */
export default function StoryFlow({ part }) {
  return (
    <div className="story-flow">
      {part === 'intro' ? (
        <>
          <Hero />
          <BrandExperience />
        </>
      ) : (
        <>
          <WebsiteBuilder />
          <WebsitePreview />
        </>
      )}
    </div>
  );
}
