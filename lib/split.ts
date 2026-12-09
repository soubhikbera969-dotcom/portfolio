export function splitChars(text: string) {
  return Array.from(text);
}

function seeded(index: number, salt: number) {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

// Rounded so SSR and client produce identical inline styles (React serializes
// server-side style floats at reduced precision, which otherwise hydrates dirty).
const round = (n: number) => Math.round(n * 1000) / 1000;

export function jitterFor(index: number) {
  const scaleY = round(0.9 + seeded(index, 1) * 0.22);
  const dy = round(-2 + seeded(index, 2) * 5);
  const delay = round(seeded(index, 3) * 0.14);
  return { scaleY, dy, delay };
}
