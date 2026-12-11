/**
 * Texte découpé en phrases : chaque phrase est un <span data-sentence>,
 * révélé une à une au défilement par `revealSentences`.
 * `paragraphs` : un tableau de paragraphes, chacun étant un tableau de phrases.
 */
export default function SentenceText({ paragraphs, className, paragraphClassName }) {
  return (
    <div className={className}>
      {paragraphs.map((sentences) => (
        <p className={paragraphClassName} key={sentences[0]}>
          {sentences.map((sentence, index) => (
            <span data-sentence key={sentence}>
              {index > 0 ? ' ' : ''}
              {sentence}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
