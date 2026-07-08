/* Thin line SVG icon set (2px stroke) for Why Local + Values sections */
const base = {
  width: 80,
  height: 80,
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export const iconPaths = {
  connection: (
    <>
      <circle cx="14" cy="16" r="5" />
      <circle cx="34" cy="32" r="5" />
      <path d="M18 19l12 10" />
      <path d="M9 40c0-4 3-7 5-7s5 3 5 7" />
    </>
  ),
  hidden: (
    <>
      <path d="M6 24s7-11 18-11 18 11 18 11-7 11-18 11S6 24 6 24z" />
      <circle cx="24" cy="24" r="4.5" />
    </>
  ),
  food: (
    <>
      <path d="M12 6v10a4 4 0 008 0V6" />
      <path d="M16 6v14" />
      <path d="M16 20v22" />
      <path d="M34 6c-3 0-5 4-5 10s2 8 5 8v18" />
    </>
  ),
  culture: (
    <>
      <path d="M8 42V22l16-12 16 12v20" />
      <path d="M18 42V30h12v12" />
      <path d="M24 4v6" />
    </>
  ),
  guide: (
    <>
      <circle cx="24" cy="16" r="7" />
      <path d="M10 40c0-8 6-12 14-12s14 4 14 12" />
    </>
  ),
  story: (
    <>
      <path d="M10 8h20a6 6 0 016 6v26l-8-5-8 5V14a6 6 0 00-6-6z" />
      <path d="M10 8a6 6 0 00-6 6v22" />
    </>
  ),
};

export default function Icon({ name, size = 80, ...rest }) {
  const paths = iconPaths[name] || iconPaths.connection;
  return (
    <svg {...base} width={size} height={size} aria-hidden="true" {...rest}>
      {paths}
    </svg>
  );
}
