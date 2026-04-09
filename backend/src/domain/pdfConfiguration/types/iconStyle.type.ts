export const IconStyleTypes = {
    CHECK: "CHECK",
    START: "START",
    FIRE: "FIRE",
    COIN: "COIN"
} as const;

export type IconStyleType = keyof typeof IconStyleTypes;