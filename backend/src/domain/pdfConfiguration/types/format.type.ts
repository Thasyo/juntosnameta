export const FormatTypes = {
    A4: 'A4',
    A5: 'A5',
} as const;

export type FormatType = keyof typeof FormatTypes;