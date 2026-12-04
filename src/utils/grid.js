export const GRID_SIZE = 22;

export function snapToGrid(value, size = GRID_SIZE) {
  return Math.max(10, Math.round(value / size) * size);
}
