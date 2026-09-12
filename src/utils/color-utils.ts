export function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = hex
    .replace('#', '')
    .match(/.{2}/g)!
    .map((n) => parseInt(n, 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
