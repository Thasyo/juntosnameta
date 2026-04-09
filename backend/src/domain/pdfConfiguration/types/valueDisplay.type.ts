export const ValueDisplayTypes = {
    FULL: 'FULL',
    INDEX: 'INDEX',
    HIDDEN: 'HIDDEN',
} as const;

export type ValueDisplayType = keyof typeof ValueDisplayTypes;