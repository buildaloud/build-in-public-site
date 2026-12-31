const WIDTH = 500;
const LOW = 60;
const HIGH = 8;

export function guessLine(at: number | null, count: number): string {
  if (at === null) return `M0 ${LOW}H${WIDTH}`;
  return `M0 ${LOW}H${((at + 0.5) / count) * WIDTH}V${HIGH}H${WIDTH}`;
}
