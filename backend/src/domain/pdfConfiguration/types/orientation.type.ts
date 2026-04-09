export const OrientationTypes = {
  VERTICAL: "VERTICAL",
  HORIZONTAL: "HORIZONTAL",
} as const;

export type OrientationType = keyof typeof OrientationTypes;