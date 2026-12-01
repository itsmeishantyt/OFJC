/** Brand colour → surface classes. One place for every "tone" prop. */
export type Tone = 'red' | 'royal' | 'yellow' | 'navy' | 'white';

export const toneSurface: Record<Tone, string> = {
  red: 'bg-red-600 text-white',
  royal: 'bg-royal-600 text-white',
  yellow: 'bg-yellow-400 text-navy-950',
  navy: 'bg-navy-950 text-white',
  white: 'bg-white text-navy-950 border border-line',
};

/** Secondary text colour that passes AA on each surface. */
export const toneMuted: Record<Tone, string> = {
  red: 'text-white/90',
  royal: 'text-white/90',
  yellow: 'text-navy-950/85',
  navy: 'text-on-dark-muted',
  white: 'text-muted',
};

/** Photo-placeholder fills (slightly deeper navy, as in the template). */
export const tonePlaceholder: Record<Exclude<Tone, 'white'>, string> = {
  red: 'bg-red-600 text-white',
  royal: 'bg-royal-600 text-white',
  yellow: 'bg-yellow-400 text-navy-950',
  navy: 'bg-navy-800 text-white',
};
