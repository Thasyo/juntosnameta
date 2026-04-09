export const BackgroundTypes = {
    WHITE: 'WHITE',
    PAPER: 'PAPER',
    GRID: 'GRID',
    DOTTED: 'DOTTED',
} as const;

export type BackgroundType = keyof typeof BackgroundTypes;