export const MarginStyleTypes = {
    COMPACT: 'COMPACT',
    SPACIOUS: 'SPACIOUS',
} as const;

export type MarginStyleType = keyof typeof MarginStyleTypes;