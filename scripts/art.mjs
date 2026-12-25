// All pictures in the README. Plain SVG: no scripts, no outside files, motion in CSS only.
import { fitLine, fitTitle, line, measure, mono, sans, xml } from './type.mjs';

const INK = '#111111';
const PAPER = '#f4f4f2';
const BLUE = '#1f3f99';
const GOLD = '#c9a24d';

const svg = (w, h, { title, desc = '', css = '' }, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
<title>${xml(title)}</title>${desc && `\n<desc>${xml(desc)}</desc>`}${
    css && `\n<style>${css}\n@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }</style>`
  }
${body.flat(9).filter(Boolean).join('\n')}
</svg>
`;

const rect = (x, y, w, h, r, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${more && ` ${more}`}/>`;
const circle = (cx, cy, r, fill, more = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${more && ` ${more}`}/>`;

// ---------- Cassettes ----------

// shell and edge: the plastic. band and stripes: the lower part of the label. side: text on the shell.
export const COLORWAYS = [
  { name: 'blue', shell: BLUE, edge: '#5f7ed6', band: '#cbd7f7', stripes: [BLUE, GOLD], side: '#ffffff' },
  { name: 'gold', shell: GOLD, edge: '#e6cb8b', band: BLUE, stripes: ['#8fa8ee', PAPER], side: INK },
  { name: 'rose', shell: '#b03f63', edge: '#dd86a0', band: '#f7cdd8', stripes: ['#b03f63', GOLD], side: '#ffffff' },
  { name: 'teal', shell: '#1a6a66', edge: '#58a8a2', band: '#bfe4dd', stripes: ['#1a6a66', GOLD], side: '#ffffff' },
  { name: 'sky', shell: '#9db8f2', edge: '#c9d8fb', band: '#f3dfb0', stripes: [BLUE, '#b03f63'], side: INK },
  { name: 'plum', shell: '#5b3c8c', edge: '#9a7fc7', band: '#ddd0f3', stripes: ['#5b3c8c', GOLD], side: '#ffffff' },
];
const SLEEPY = { shell: '#d3dcf3', edge: '#aebbdf', band: '#e3e9f8', stripes: ['#aebbdf', '#dcc58f'], side: '#3d4d7d' };

/** FNV-1a: the same slug always gets the same color. */
export function colorway(slug) {
  let h = 0x811c9dc5;
  for (const b of Buffer.from(slug)) h = Math.imul(h ^ b, 0x01000193) >>> 0;
  return COLORWAYS[((h ^ (h >>> 15)) >>> 0) % COLORWAYS.length];
}

const TAPE_CSS = `
.reel { animation: turn 7s linear infinite; }
@keyframes turn { to { transform: rotate(-360deg); } }`;

const LABEL = { x: 26, y: 22, w: 348, h: 172, r: 12, left: 44, width: 312 };
const BAND_Y = 128;

function shell(c) {
  const screw = (x) => [circle(x, 224, 7, c.edge), `<path d="M${x - 3.5} 227.5l7-7" stroke="${c.shell}" stroke-width="2.4" stroke-linecap="round"/>`];
  return [
    rect(6, 6, 388, 248, 22, c.shell, `stroke="${c.edge}" stroke-width="3"`),
    `<path d="M108 252.500L122 207q1.5-5 7-5H271q5.5 0 7 5L292 252.5" fill="none" stroke="${c.edge}" stroke-width="3"/>`,
    screw(32),
    screw(368),
    circle(144, 229, 7, c.edge),
    circle(256, 229, 7, c.edge),
  ];
}

function label(c) {
  const { x, y, w, h, r } = LABEL;
  const bottom = y + h;
  return [
    rect(x, y, w, h, r, '#fffefb'),
    `<path d="M${x} ${BAND_Y}H${x + w}V${bottom - r}a${r} ${r} 0 0 1-${r} ${r}H${x + r}a${r} ${r} 0 0 1-${r}-${r}Z" fill="${c.band}"/>`,
    rect(x, BAND_Y, w, 5, 0, c.stripes[0]),
    rect(x, BAND_Y + 5, w, 4, 0, c.stripes[1]),
  ];
}

const rule = (y, color = '#111111') => [`<path d="M${LABEL.left} ${y}H356" stroke="${color}" stroke-width="1.5"/>`, circle(356, y, 4.5, GOLD)];

function reel(cx, cy, pack, r = 17) {
  const teeth = [0, 60, 120, 180, 240, 300].map((a) => rect(-2.5, -r + 2, 5, 7, 1.5, '#2a2f3d', `transform="rotate(${a})"`));
  return [
    circle(cx, cy, pack, '#4a372c'),
    `<g transform="translate(${cx} ${cy})"><g class="reel">${circle(0, 0, r, '#ffffff')}${circle(0, 0, r - 6, '#d9deea')}${teeth.join('')}</g></g>`,
  ];
}

const tapeWindow = [
  rect(130, 143, 140, 46, 23, '#1b1e27'),
  '<clipPath id="w"><rect x="130" y="143" width="140" height="46" rx="23"/></clipPath>',
  `<g clip-path="url(#w)">${[reel(156, 166, 32), reel(244, 166, 22)].flat(9).join('')}</g>`,
  rect(131, 144, 138, 44, 22, 'none', 'stroke="#ffffff" stroke-opacity=".22" stroke-width="2"'),
];

function chip(text, cx) {
  if (!text) return '';
  const { size, lines } = fitLine(sans, text, 76, 16, 12);
  const w = Math.max(56, measure(sans, lines[0], size) + 16);
  return [rect(+(cx - w / 2).toFixed(1), 152, +w.toFixed(1), 28, 14, '#fffefb'), line(sans, lines[0], cx, 166 + size * 0.36, size, { anchor: 'middle', fill: INK })];
}

function titleLines(text, fill = INK) {
  const { size, lines } = fitTitle(mono, text, LABEL.width, { one: 42, oneMin: 34, two: 32, twoMin: 20 });
  const baselines = lines.length === 1 ? [77] : [52, 85];
  return lines.map((l, i) => line(mono, l, LABEL.left, baselines[i], size, { fill }));
}

/** "originally by Edvard Grieg", or "traditional song" for a song with no known writer. A credit that names a version stays as it is. */
export const originally = ({ original }) => {
  if (/^trad(itional|\.)?$/i.test(original)) return 'traditional song';
  return /\bversion\b/i.test(original) ? original : `originally by ${original}`;
};

export function tape(song) {
  const c = colorway(song.slug);
  const artist = song.original && fitLine(sans, originally(song), LABEL.width, 17, 14);
  return svg(
    400,
    260,
    {
      title: song.original ? `${song.title}, ${originally(song)}` : song.title,
      css: TAPE_CSS,
    },
    [
      shell(c),
      label(c),
      titleLines(song.title),
      rule(95),
      artist && line(sans, artist.lines[0], LABEL.left, 117, artist.size, { fill: '#444444' }),
      tapeWindow,
      chip(song.key.replace(/♯/g, '#').replace(/♭/g, 'b'), 79),
      chip(song.bpm && `${song.bpm} BPM`, 321),
      line(mono, 'side A', 200, 235, 19, { anchor: 'middle', fill: c.side }),
    ],
  );
}

/** A tape that sleeps until the next cover is ready. */
export function sleepyTape(text) {
  const c = SLEEPY;
  // The two reels are the closed eyes.
  const eye = (cx) => [
    circle(cx, 164, 16, '#ffffff'),
    `<path d="M${cx - 8} 163q8 9 16 0" fill="none" stroke="#1b1e27" stroke-width="3.6" stroke-linecap="round"/>`,
  ];
  const z = (x, y, size, i) => `<g class="z z${i}">${line(mono, 'z', x, y, size, { fill: BLUE })}</g>`;
  return svg(
    400,
    260,
    {
      title: text,
      desc: 'A sleepy blank cassette',
      css: `
.z { animation: drift 4.5s ease-in-out infinite; }
.z2 { animation-delay: -1.5s; }
.z3 { animation-delay: -3s; }
.face { animation: breathe 4.5s ease-in-out infinite; }
@keyframes drift { 0%, 100% { transform: translate(0, 3px); opacity: .55; } 50% { transform: translate(3px, -4px); opacity: 1; } }
@keyframes breathe { 50% { transform: translateY(1.500px); } }`,
    },
    [
      shell(c),
      label(c),
      titleLines(text, '#2b3a68'),
      rule(95, '#aebbdf'),
      rect(114, 139, 172, 52, 26, '#1b1e27'),
      '<g class="face">',
      eye(152),
      eye(248),
      '<path d="M191 166q9 10 18 0" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>',
      '<ellipse cx="178" cy="175" rx="6.5" ry="4.5" fill="#e98aa4"/><ellipse cx="222" cy="175" rx="6.5" ry="4.5" fill="#e98aa4"/>',
      '</g>',
      z(298, 180, 24, 1),
      z(314, 166, 32, 2),
      z(335, 154, 42, 3),
    ],
  );
}

export function blankTape() {
  return svg(400, 260, { title: 'Blank tape' }, [shell(SLEEPY), label(SLEEPY), rule(62, '#aebbdf'), rule(95, '#aebbdf'), tapeWindow]);
}

// ---------- Hero ----------

// The lit cells are the first bars of "Ode to Joy". One row for each note, then the hi-hat and the kick.
const MELODY = 'EEFGGFEDCCDEEDD-';
const ROWS = ['G', 'F', 'E', 'D', 'C', 'hat', 'kick'];
const STEP = 0.4;
const START = 6; // The playhead is here in the first frame and when motion is off.

const THEMES = {
  light: { bg: PAPER, edge: '#e4e4e0', text: INK, soft: '#444444', eyebrow: BLUE, device: '#ffffff', deviceEdge: '#d5d9e6', off: '#e9ecf4', note: BLUE, hat: '#a9bbee', head: BLUE, dot: '#c3cade' },
  dark: { bg: '#141a2a', edge: '#2a3550', text: '#ffffff', soft: '#c5cbdb', eyebrow: '#a9bbf2', device: '#0c101b', deviceEdge: '#2f3b5a', off: '#1f2740', note: '#6d8df0', hat: '#3f5aa8', head: '#a9bbf2', dot: '#414d70' },
};

export function hero(mode) {
  const t = THEMES[mode];
  const D = { x: 616, y: 62, w: 616, h: 316 };
  const pitch = 36;
  const cell = 28;
  const gx = D.x + 24;
  const gy = D.y + 24;
  const lit = (row, col) => (row === 'kick' ? col % 4 === 0 : row === 'hat' ? col % 2 === 0 : MELODY[col] === row);
  const color = { kick: GOLD, hat: t.hat };
  const at = (col) => ((col - START) * STEP).toFixed(1);

  const off = [];
  const on = [];
  ROWS.forEach((row, r) => {
    for (let col = 0; col < 16; col++) {
      const x = gx + col * pitch;
      const y = gy + r * pitch;
      if (!lit(row, col)) off.push(`M${x + 7} ${y}h${cell - 14}a7 7 0 0 1 7 7v${cell - 14}a7 7 0 0 1-7 7h-${cell - 14}a7 7 0 0 1-7-7v-${cell - 14}a7 7 0 0 1 7-7Z`);
      else on.push(`<g transform="translate(${x + cell / 2} ${y + cell / 2})">${rect(-14, -14, cell, cell, 7, color[row] ?? t.note, `class="on" style="animation-delay:${at(col - 16)}s"`)}</g>`);
    }
  });
  const dots = Array.from({ length: 16 }, (_, i) => circle(gx + i * pitch + cell / 2, D.y + D.h - 22, i % 4 ? 2.5 : 4.5, i % 4 ? t.dot : GOLD));

  const single = 'M0 0a8.5 6.5-20 1 1-3.5-5.200V-34q2 8 9 11t5 13q-1-7-10.5-9V0Z';
  const pair = 'M0 0a8.5 6.5-20 1 1-3.5-5.200V-36L21-42V-6a8.5 6.5-20 1 1-3.5-5.200V-31L0-26Z';
  const note = (x, y, scale, shape, fill, delay) =>
    `<g transform="translate(${x} ${y}) scale(${scale})"><path class="note" style="animation-delay:-${delay}s" d="${shape}" fill="${fill}"/></g>`;

  const x = 64;
  const covers = 112;
  const coversWidth = measure(mono, 'Covers', covers, -0.02);
  return svg(
    1280,
    420,
    {
      title: 'Strudel Covers by Linda Vivah',
      desc: 'Instrumental song covers and mashups, coded in Strudel. The lit steps on the sequencer are the first bars of Ode to Joy.',
      css: `
.head { transform: translateX(${START * pitch}px); animation: sweep ${16 * STEP}s steps(16) -${START * STEP}s infinite; }
.on { animation: hit ${16 * STEP}s ease-out infinite; }
.note { animation: rise 7s ease-in-out infinite; }
@keyframes sweep { from { transform: translateX(0); } to { transform: translateX(${16 * pitch}px); } }
@keyframes hit { 0% { transform: scale(1.22); } 9%, 100% { transform: scale(1); } }
@keyframes rise { 0% { transform: translateY(16px); opacity: 0; } 25%, 65% { opacity: 1; } 100% { transform: translateY(-26px); opacity: 0; } }`,
    },
    [
      rect(1, 1, 1278, 418, 30, t.bg, `stroke="${t.edge}" stroke-width="2"`),
      line(sans, 'LINDA VIVAH', x + 4, 74, 21, { fill: t.eyebrow, tracking: 0.14 }),
      line(mono, 'Strudel', x, 172, 112, { fill: t.text, tracking: -0.02 }),
      line(mono, 'Covers', x, 283, covers, { fill: t.text, tracking: -0.02 }),
      `<path d="M${x + 2} 306H${(x + coversWidth).toFixed(1)}" stroke="${t.text}" stroke-width="3"/>`,
      circle(+(x + coversWidth).toFixed(1), 306, 9, GOLD),
      line(sans, 'Instrumental song covers and mashups,', x + 2, 350, 25, { fill: t.soft }),
      line(sans, 'coded in Strudel', x + 2, 382, 25, { fill: t.soft }),
      rect(D.x, D.y, D.w, D.h, 26, t.device, `stroke="${t.deviceEdge}" stroke-width="2"`),
      `<path d="${off.join('')}" fill="${t.off}"/>`,
      `<g class="head">${rect(gx - 4, gy - 8, pitch, 7 * pitch + 6, 10, t.head, 'fill-opacity=".16"')}</g>`,
      on,
      dots,
      note(548, 128, 1.15, pair, GOLD, 2.4),
      note(584, 214, 0.85, single, t.note, 4.4),
      note(1150, 48, 0.8, single, t.note, 3),
      note(1192, 52, 0.85, pair, GOLD, 1.8),
    ],
  );
}

// ---------- Small parts ----------

export function playButton() {
  const text = 'Play in Strudel';
  const w = Math.ceil(measure(sans, text, 18) + 68);
  return svg(w, 44, { title: text }, [
    rect(1, 1, w - 2, 42, 21, BLUE, 'stroke="#5f7ed6" stroke-width="2"'),
    '<path d="M22 14.500v15a1.5 1.5 0 0 0 2.3 1.200l11.5-7.500a1.5 1.5 0 0 0 0-2.400l-11.5-7.500a1.5 1.5 0 0 0-2.3 1.200Z" fill="#ffffff"/>',
    line(sans, text, 46, 28.5, 18, { fill: '#ffffff' }),
  ]);
}

export function divider() {
  const n = 45;
  const bars = Array.from({ length: n }, (_, i) => {
    const middle = 1 - Math.abs(i - (n - 1) / 2) / (n / 2);
    const h = Math.round(6 + 40 * middle * (0.55 + 0.45 * Math.sin(i * 1.9) ** 2));
    return `<g transform="translate(${8 + i * 14} 28)">${rect(-3, -h / 2, 6, h, 3, i % 6 === 4 ? GOLD : '#5f7ed6', `class="bar" style="animation-delay:-${((i * 0.37) % 1.8).toFixed(2)}s"`)}</g>`;
  });
  return svg(632, 56, { title: 'Equalizer', css: `
.bar { animation: bounce 1.8s ease-in-out infinite; }
@keyframes bounce { 50% { transform: scaleY(.45); } }` }, bars);
}
