/**
 * Generates the placeholder architectural artwork used by the demo catalogue.
 * Replace `public/art/*.svg` with real photography (or Supabase Storage URLs)
 * before launch; run `node scripts/generate-placeholder-art.mjs` to rebuild.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = resolve(dirname(fileURLToPath(import.meta.url)), "../public/art");

const palettes = [
  ["#171b22", "#0d0f13", "#d4af37"],
  ["#1b1a17", "#0f1115", "#c5a059"],
  ["#141a1c", "#0d1013", "#e8bf6a"],
  ["#1a1620", "#101014", "#d4af37"],
];

/** Line-art motifs, drawn inside a 1600x1100 viewBox. */
const motifs = {
  window: (gold) => `
    <rect x="360" y="180" width="880" height="740" fill="none" stroke="${gold}" stroke-width="3" opacity="0.75"/>
    <line x1="800" y1="180" x2="800" y2="920" stroke="${gold}" stroke-width="2" opacity="0.5"/>
    <line x1="360" y1="480" x2="1240" y2="480" stroke="${gold}" stroke-width="2" opacity="0.5"/>
    <rect x="392" y="212" width="376" height="236" fill="${gold}" opacity="0.07"/>
    <rect x="832" y="512" width="376" height="376" fill="${gold}" opacity="0.05"/>`,
  partition: (gold) => `
    <rect x="220" y="150" width="1160" height="800" fill="none" stroke="${gold}" stroke-width="3" opacity="0.7"/>
    ${[0, 1, 2, 3]
      .map(
        (i) =>
          `<rect x="${252 + i * 288}" y="182" width="256" height="736" fill="${gold}" opacity="${0.04 + i * 0.02}" stroke="${gold}" stroke-opacity="0.35" stroke-width="2"/>`,
      )
      .join("")}
    <line x1="220" y1="960" x2="1380" y2="960" stroke="${gold}" stroke-width="4" opacity="0.6"/>`,
  door: (gold) => `
    <rect x="520" y="120" width="560" height="860" fill="none" stroke="${gold}" stroke-width="3" opacity="0.75"/>
    <rect x="560" y="160" width="480" height="500" fill="${gold}" opacity="0.06"/>
    <circle cx="1020" cy="720" r="12" fill="${gold}" opacity="0.8"/>
    <line x1="560" y1="760" x2="1040" y2="760" stroke="${gold}" stroke-width="2" opacity="0.45"/>
    <line x1="560" y1="840" x2="1040" y2="840" stroke="${gold}" stroke-width="2" opacity="0.35"/>`,
  furniture: (gold) => `
    <rect x="280" y="520" width="1040" height="220" rx="18" fill="${gold}" opacity="0.08" stroke="${gold}" stroke-opacity="0.45" stroke-width="2"/>
    <rect x="340" y="740" width="40" height="150" fill="${gold}" opacity="0.35"/>
    <rect x="1220" y="740" width="40" height="150" fill="${gold}" opacity="0.35"/>
    <rect x="360" y="330" width="300" height="190" rx="14" fill="none" stroke="${gold}" stroke-width="2" opacity="0.5"/>
    <line x1="760" y1="330" x2="760" y2="520" stroke="${gold}" stroke-width="2" opacity="0.3"/>`,
};

function svg(motif, paletteIndex) {
  const [top, bottom, gold] = palettes[paletteIndex % palettes.length];
  const id = `${motif}-${paletteIndex}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1100" width="1600" height="1100" role="img">
  <defs>
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="${top}"/>
      <stop offset="1" stop-color="${bottom}"/>
    </linearGradient>
    <radialGradient id="glow-${id}" cx="0.5" cy="0.32" r="0.6">
      <stop offset="0" stop-color="${gold}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${gold}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="1100" fill="url(#bg-${id})"/>
  <rect width="1600" height="1100" fill="url(#glow-${id})"/>
  ${motifs[motif](gold)}
  <rect width="1600" height="1100" fill="none" stroke="${gold}" stroke-opacity="0.12" stroke-width="8"/>
</svg>
`;
}

const files = [];
for (const motif of Object.keys(motifs)) {
  for (let i = 0; i < 4; i += 1) {
    files.push([`${motif}-${i + 1}.svg`, svg(motif, i)]);
  }
}
files.push(["hero.svg", svg("partition", 0)]);
files.push(["workshop.svg", svg("furniture", 1)]);
files.push(["delivery.svg", svg("door", 2)]);

await mkdir(outDir, { recursive: true });
await Promise.all(
  files.map(([name, contents]) => writeFile(resolve(outDir, name), contents)),
);
console.log(`Wrote ${files.length} SVG files to ${outDir}`);
