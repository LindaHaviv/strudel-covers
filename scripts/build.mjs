// Builds the tapes and the three generated parts of README.md from the files in songs/.
//   npm run build               write the files
//   npm run build -- --check    write nothing, fail if a file is out of date
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { blankTape, divider, hero, originally, playButton, sleepyTape, tape } from './art.mjs';
import { knownLinks, playLink } from './link.mjs';
import { readSongs } from './songs.mjs';

const ROW = 3;
const SHELF_MAX = 6;
const README_WARN = 400 * 1024;
const README_MAX = 500 * 1024; // GitHub cuts off a longer README.

/** Safe in an HTML attribute and in a Markdown table cell. */
export const esc = (s) => s.replace(/[&<>"'`|*_~[\]\\$!#@:]/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * A tag value as visible text. GitHub makes links from URLs, "www." names, emails and @names, also when
 * they are escaped. An invisible word joiner (U+2060) at the point where each one starts prevents that.
 */
export const plain = (s) => esc(s.replace(/@|:(?=\/)|(?<=www)(?=\.)/gi, '$&\u2060')).replaceAll('\u2060', '&#8288;');

const short = (s, max) => ([...s].length > max ? `${[...s].slice(0, max - 1).join('').trimEnd()}…` : s);

export function shelf(songs) {
  const img = (file, alt) => `<img src="assets/tapes/${file}.svg" width="31%" alt="${alt}">`;
  const blank = img('_plain', 'Blank tape');
  let cards;
  if (songs.length === 0) {
    cards = [blank, img('_first', 'A sleepy tape: first tape coming soon'), blank];
  } else {
    cards = songs
      .toReversed()
      .slice(0, SHELF_MAX)
      .map((s) => {
        const alt = s.original ? `Play ${s.title}, ${originally(s)}` : `Play ${s.title}`;
        return `<a href="${s.link}">${img(s.slug, esc(alt))}</a>`;
      });
    if (cards.length % ROW) cards.push(img('_blank', 'A sleepy tape: next cover on the way'));
    while (cards.length % ROW) cards.push(blank);
  }
  const intro = songs.length ? 'Pick a tape and click it to play the song.\n\n' : '';
  return `${intro}<p align="center">\n${cards.map((c) => `  ${c}`).join('\n')}\n</p>`;
}

export function tracks(songs) {
  if (songs.length === 0) return 'No tracks yet. The first one is on its way. 📼';
  const watch = songs.some((s) => s.video);
  const row = (cells) => `| ${cells.join(' | ')} |`;
  const noBreak = (text) => text.replaceAll(' ', '&nbsp;');
  // GitHub shrinks a picture in a narrow column. The spaces around "Play" keep the button at full size.
  const space = '&nbsp;'.repeat(11);
  const head = ['#', 'Song', 'Originally by', 'Key', 'Tempo', `${space}Play${space}`, ...(watch ? ['Watch'] : [])];
  const rows = songs.toReversed().map((s) => {
    const details = s.details && `<br><sub>${plain(short(s.details, 160))}</sub>`;
    return row([
      s.number,
      `[${plain(short(s.title, 120))}](songs/${encodeURIComponent(s.file).replace(/[()'*!]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)})${details}`,
      plain(short(s.original, 120)),
      s.key.length > 12 ? plain(short(s.key, 40)) : noBreak(plain(s.key)),
      s.bpm && noBreak(`${s.bpm} BPM`),
      `<a href="${s.link}"><img src="assets/play.svg" width="120" alt="Play ${esc(s.title)} in Strudel"></a>`,
      ...(watch ? [s.video && `<a href="${esc(s.video)}" aria-label="Watch ${esc(short(s.title, 120))}">Watch</a>`] : []),
    ]);
  });
  return [row(head), row(head.map(() => '---')), ...rows].join('\n');
}

export function howToPlay(songs) {
  if (songs.length === 0) return 'The first tape is on its way. When it lands, one click will open its code in Strudel.';
  return `1. Click a tape, or a **Play in Strudel** button.
2. Strudel opens with the code already in it.
3. Press play. Browsers stay silent until you click.`;
}

export function fill(readme, name, content) {
  const start = `<!-- ${name}:start -->`;
  const end = `<!-- ${name}:end -->`;
  for (const mark of [start, end]) {
    const count = readme.split(mark).length - 1;
    if (count !== 1) throw new Error(`README.md must have the marker ${mark} one time. It is there ${count} times.`);
  }
  const from = readme.indexOf(start) + start.length;
  const to = readme.indexOf(end);
  if (to < from) throw new Error(`README.md has ${end} before ${start}.`);
  return `${readme.slice(0, from)}\n${content}\n${readme.slice(to)}`;
}

/** Returns the files that changed, or that would change with `check`. */
export function build({ root, check = false, warn = console.warn }) {
  const read = (path) => (existsSync(join(root, path)) ? readFileSync(join(root, path), 'utf8') : undefined);
  const readme = read('README.md');
  if (readme === undefined) throw new Error('README.md is missing.');

  const links = knownLinks(readme);
  const songs = readSongs(root, warn).map((s) => ({ ...s, link: links.get(s.code) ?? playLink(s.code) }));

  const files = new Map([
    ['assets/hero-light.svg', hero('light')],
    ['assets/hero-dark.svg', hero('dark')],
    ['assets/play.svg', playButton()],
    ['assets/divider.svg', divider()],
    ['assets/tapes/_first.svg', sleepyTape('first tape coming soon')],
    ['assets/tapes/_blank.svg', sleepyTape('next cover on the way')],
    ['assets/tapes/_plain.svg', blankTape()],
    ...songs.map((s) => [`assets/tapes/${s.slug}.svg`, tape(s)]),
    ['README.md', [['shelf', shelf], ['tracks', tracks], ['play', howToPlay]].reduce((text, [name, part]) => fill(text, name, part(songs)), readme)],
  ]);
  const size = Buffer.byteLength(files.get('README.md'));
  const kb = `README.md is ${Math.round(size / 1024)} KB`;
  if (size >= README_MAX) throw new Error(`${kb}. The page is too big for GitHub, which stops at 500 KB. Tell Michael: short links are the fix.`);
  if (size > README_WARN) warn(`${kb}. GitHub cuts off a README at 500 KB. Tell Michael: short links are the fix.`);

  const changed = [...files].filter(([path, text]) => read(path) !== text).map(([path]) => path);
  const tapes = join(root, 'assets/tapes');
  const old = (existsSync(tapes) ? readdirSync(tapes) : [])
    .filter((f) => f.endsWith('.svg') && !files.has(`assets/tapes/${f}`))
    .map((f) => `assets/tapes/${f}`);
  if (!check) {
    for (const path of changed) {
      mkdirSync(dirname(join(root, path)), { recursive: true });
      writeFileSync(join(root, path), files.get(path));
    }
    for (const path of old) rmSync(join(root, path));
  }
  return { songs: songs.length, changed: [...changed, ...old] };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const { values } = parseArgs({ options: { check: { type: 'boolean', default: false }, root: { type: 'string' } } });
  const root = values.root ? resolve(values.root) : fileURLToPath(new URL('..', import.meta.url));
  try {
    const { songs, changed } = build({ root, check: values.check });
    if (values.check && changed.length) {
      console.error(`Out of date. Run "npm run build" and commit:\n${changed.map((f) => `  ${f}`).join('\n')}`);
      process.exitCode = 1;
    } else {
      console.log(`${songs} songs. ${changed.length ? `Updated:\n${changed.map((f) => `  ${f}`).join('\n')}` : 'All files are up to date.'}`);
    }
  } catch (err) {
    console.error(`Build failed: ${err.message}`);
    process.exitCode = 1;
  }
}
