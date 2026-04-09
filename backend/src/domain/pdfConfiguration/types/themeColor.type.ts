export const ThemeColorTypes = {
    EMERALD: 'EMERALD',
    BLUE: 'BLUE',
    PURPLE: 'PURPLE',
    PINK: 'PINK',
    BLACK: 'BLACK',
    WHITEGOLD: 'WHITEGOLD'
} as const;

export type ThemeColorType = keyof typeof ThemeColorTypes;