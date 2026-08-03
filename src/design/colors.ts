/**
 * Brand palette, taken verbatim from the design handoff
 * (`Evenpace Design Identity.dc.html`). Values are not derived or themed —
 * they are the source of truth other tokens and components read from.
 */
export const colors = {
  ink: '#111111',
  /** The splash frame's own background, a hair darker than `ink`: `#0d0d0d`, not `#111`. */
  splash: '#0d0d0d',
  cream: '#F1EEE8',
  canvas: '#e9e6df',
  white: '#FFFFFF',

  accentBlue: '#3B4CCB',
  accentBlueSurface: '#EDEFFA',

  tagSpecifique: '#F2C94C',
  tagSteady: '#6A6AE0',
  tagTest: '#FF8A5B',

  positive: '#3B7A57',

  border: '#DDDDDD',
  borderLight: '#EEEEEE',
  toggleOff: '#DDDDDD',

  textPrimary: '#111111',
  textSecondary: '#555555',
  textMuted: '#888888',
  textFaint: '#999999',
} as const;

/**
 * `core`'s `SessionType` ('evaluation' | 'endurance' | 'specifique' | 'vma')
 * mapped onto the four calendar tag colours above. A type-only coupling to
 * `core` — no runtime import — so this stays the single place a session's
 * type turns into a colour and a short tag label.
 */
export type SessionTypeTag = { color: string; label: string };

export const sessionTypeTag: Record<
  'evaluation' | 'endurance' | 'specifique' | 'vma',
  SessionTypeTag
> = {
  evaluation: { color: colors.tagSteady, label: 'Évaluation' },
  endurance: { color: colors.tagSteady, label: 'STA' },
  specifique: { color: colors.tagSpecifique, label: 'SPÉ' },
  vma: { color: colors.tagTest, label: 'VMA' },
};
