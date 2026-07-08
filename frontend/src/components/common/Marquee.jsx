import './Marquee.css';

/**
 * Infinite horizontal marquee. Duplicates content and translates -50%.
 * Pauses on hover. Reused by the home ticker and the about press strip.
 */
export default function Marquee({
  items = [],
  speed = 35,
  separator = '•',
  className = '',
  renderItem,
}) {
  const row = (key) => (
    <div className="marquee__row" key={key} aria-hidden={key === 'b'}>
      {items.map((item, i) => (
        <span className="marquee__item" key={i}>
          {renderItem ? renderItem(item) : item}
          {separator && <span className="marquee__sep">{separator}</span>}
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee ${className}`}>
      <div className="marquee__track" style={{ '--marquee-duration': `${speed}s` }}>
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}
