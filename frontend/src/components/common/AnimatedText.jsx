/**
 * Splits text into word-mask spans that clip-reveal upward.
 * Reveal is driven by an ancestor gaining the `is-inview` class
 * (see useReveal + animations.css). Pass an array for explicit lines.
 */
export default function AnimatedText({ text, as: Tag = 'span', className = '', stagger = 0.06 }) {
  const lines = Array.isArray(text) ? text : [text];
  let idx = 0;

  return (
    <Tag className={className}>
      {lines.map((line, li) => (
        <span className="anim-line" key={li} style={{ display: 'block' }}>
          {String(line)
            .split(' ')
            .map((word, wi) => {
              const delay = idx * stagger;
              idx += 1;
              return (
                <span
                  className="word-mask"
                  key={wi}
                  style={{ '--reveal-delay': `${delay}s`, marginRight: '0.26em' }}
                >
                  <span>{word}</span>
                </span>
              );
            })}
        </span>
      ))}
    </Tag>
  );
}
