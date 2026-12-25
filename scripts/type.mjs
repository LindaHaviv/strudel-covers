// Text as outlines. An SVG shown through <img> cannot load a font, so the letters become paths.
import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';

const load = (name) => {
  const b = readFileSync(new URL(`../assets/fonts/${name}`, import.meta.url));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};

export const serif = { font: load('InstrumentSerif-Italic.ttf'), css: `font-family="Georgia, 'Times New Roman', serif" font-style="italic"` };
export const sans = { font: load('Inter-SemiBold.ttf'), css: `font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="600"` };

export const xml = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const hasGlyphs = (face, text) => [...text].every((c) => face.font.charToGlyphIndex(c) > 0);
const graphemes = (s) => [...new Intl.Segmenter('en').segment(s)].map((g) => g.segment);

export function measure(face, text, size, tracking = 0) {
  if (hasGlyphs(face, text)) return face.font.getAdvanceWidth(text, size) + tracking * size * [...text].length;
  // A script that the font does not have. The guess is wide on purpose.
  return graphemes(text).reduce((w, c) => w + (/^[\u0000-\u058f]/.test(c) ? 0.62 : 1.05), 0) * size;
}

/** One line of text. `anchor` is start, middle or end. */
export function line(face, text, x, y, size, { anchor = 'start', fill, tracking = 0 } = {}) {
  const width = measure(face, text, size, tracking);
  const left = x - { start: 0, middle: width / 2, end: width }[anchor];
  if (!hasGlyphs(face, text)) {
    return `<text x="${x}" y="${y}" font-size="${size}" ${face.css} text-anchor="${anchor}" fill="${fill}">${xml(text)}</text>`;
  }
  const path = face.font.getPath(text, left, y, size, { letterSpacing: tracking });
  return `<path fill="${fill}" d="${path.toPathData(1)}"/>`;
}

function cut(face, text, size, max) {
  if (measure(face, text, size) <= max) return text;
  const parts = graphemes(text);
  const first = (n) => `${parts.slice(0, n).join('').trimEnd()}…`;
  let n = 0;
  while (n < parts.length && measure(face, first(n + 1), size) <= max) n++;
  return first(n);
}

// No label has room for more, and a very long text would make the build slow.
const cap = (text) => graphemes(text).slice(0, 120).join('');

/** The largest size at which the text fits on one line. At the smallest size the end is cut. */
export function fitLine(face, text, max, large, small) {
  text = cap(text);
  for (let size = large; size > small; size--) if (measure(face, text, size) <= max) return { size, lines: [text] };
  return { size: small, lines: [cut(face, text, small, max)] };
}

/** One large line if it fits, else two even lines, else two lines with the end cut. */
export function fitTitle(face, text, max, { one, oneMin, two, twoMin }) {
  text = cap(text);
  for (let size = one; size >= oneMin; size--) if (measure(face, text, size) <= max) return { size, lines: [text] };
  const words = text.split(' ');
  for (let size = two; size >= twoMin; size--) {
    let best;
    for (let i = 1; i < words.length; i++) {
      const lines = [words.slice(0, i).join(' '), words.slice(i).join(' ')];
      const width = Math.max(...lines.map((l) => measure(face, l, size)));
      if (width <= max && (!best || width < best.width)) best = { width, lines };
    }
    if (best) return { size, lines: best.lines };
  }
  let i = words.length;
  while (i > 1 && measure(face, words.slice(0, i).join(' '), twoMin) > max) i--;
  const rest = words.slice(i).join(' ');
  return { size: twoMin, lines: [words.slice(0, i).join(' '), rest].filter(Boolean).map((l) => cut(face, l, twoMin, max)) };
}
