export const BoxStylesType = {
  SQUARE: 'SQUARE',
  ROUNDED: 'ROUNDED',
  MINIMALIST: 'MINIMALIST',
  SHADOW: 'SHADOW',
  CARD: 'CARD'
} as const;

export type BoxStyleType = keyof typeof BoxStylesType;