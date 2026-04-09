export const LayoutTypes = {
  GRID: 'GRID',
  LIST: 'LIST',
  CALENDAR: 'CALENDAR',
  HONEYCOMB: 'HONEYCOMB',
  STAIRS: 'STAIRS'
} as const;

export type LayoutType = keyof typeof LayoutTypes;