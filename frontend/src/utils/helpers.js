export const waLink = (number, text = 'Hi LOKĀL! I’d love to know more about a local experience.') =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export const cityVar = (city) => `var(--color-${city.toLowerCase()})`;
