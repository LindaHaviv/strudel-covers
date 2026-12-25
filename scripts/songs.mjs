// Reads songs/<slug>.js and the comment tags at the top of each file.
// Tag format: https://strudel.cc/learn/metadata/. Never trust the values: each one is checked here.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const TAGS = 'title|by|original|key|bpm|added|video|details|license|url|genre|album|tag';
const VALUE_MAX = 2000;
const TAG = new RegExp(`(?:^|\\s)@(${TAGS})(?![\\w-])[ \\t]*:?`, 'g');

// Control and direction characters are not legal in XML or can flip the text around them.
const clean = (s) =>
  s
    .replace(/[\p{Cc}\p{Cs}\u2028\u2029\u200e\u200f\u202a-\u202e\u2066-\u2069\ufffe\uffff]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function readTags(text, tags) {
  const found = [...text.matchAll(TAG)];
  found.forEach((m, i) => {
    let value = text.slice(m.index + m[0].length, found[i + 1]?.index);
    if (m[1] !== 'details') value = value.split('\n')[0];
    value = clean(value.slice(0, VALUE_MAX));
    if (value && !Object.hasOwn(tags, m[1])) tags[m[1]] = value;
  });
}

// The text of each comment that starts a line. One pass over the lines, so a large file stays fast.
function* comments(code) {
  let block;
  for (const raw of code.split(/\r\n?|\n/)) {
    let line = raw.trimStart();
    if (block === undefined) {
      if (line.startsWith('//')) yield line.slice(2);
      if (!line.startsWith('/*')) continue;
      block = [];
      line = line.slice(2);
    }
    const end = line.indexOf('*/');
    block.push((end < 0 ? line : line.slice(0, end)).replace(/^\*+/, ''));
    if (end < 0) continue;
    yield block.join('\n');
    block = undefined;
  }
}

/** The first value of each tag. A title can also be in quotes at the start of a comment: // "My Song" @by Me */
export function parseTags(code) {
  const tags = {};
  let quoted;
  for (const text of comments(code)) {
    quoted ??= text.match(/^\s*"([^"\n]+)"\s*(?:@|$)/)?.[1];
    readTags(text, tags);
  }
  const title = tags.title ?? clean((quoted ?? '').slice(0, VALUE_MAX));
  return title ? { ...tags, title } : tags;
}

export function slugify(name) {
  const slug = name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return slug || 'song';
}

const titleFromSlug = (slug) => slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

export function validDate(s = '') {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return '';
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(s) ? s : '';
}

export function validBpm(s = '') {
  const n = Number(s.match(/^(\d+(?:\.\d+)?)\s*(?:bpm)?$/i)?.[1]);
  return n >= 10 && n <= 999 ? String(n) : '';
}

export function validUrl(s = '') {
  try {
    const url = new URL(s.replace(/^<(.*)>$/, '$1'));
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch {
    return '';
  }
}

function fileDate(root, path) {
  try {
    const out = execFileSync('git', ['log', '--follow', '--diff-filter=A', '--format=%as', '--', path], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const first = validDate(out.trim().split('\n').at(-1));
    if (first) return first;
  } catch {
    // No git here: use the time of the file.
  }
  return statSync(join(root, path)).mtime.toISOString().slice(0, 10);
}

const withoutLinks = (s = '') => clean(s.replace(/<https?:[^<>]*>/g, ''));

/** All songs, first added first. Each one has its track number. */
export function readSongs(root, warn = console.warn) {
  const dir = join(root, 'songs');
  if (!existsSync(dir)) return [];
  const songs = new Map();
  const entries = readdirSync(dir, { withFileTypes: true }).filter((f) => !/^[_.]/.test(f.name));
  for (const { name } of entries.filter((f) => f.isDirectory() && existsSync(join(dir, f.name, 'song.js')))) {
    warn(`songs/${name}/ is a folder, so its song is not on the page. Move songs/${name}/song.js to songs/${slugify(name)}.js`);
  }
  const files = entries
    .filter((f) => f.isFile() && f.name.endsWith('.js'))
    .map((f) => f.name)
    .sort();
  for (const file of files) {
    const name = file.slice(0, -3);
    const slug = slugify(name);
    if (slug !== name) warn(`songs/${file}: use small letters, numbers and dashes in the file name, like ${slug}.js`);
    if (songs.has(slug)) {
      throw new Error(`songs/${songs.get(slug).file} and songs/${file} both get the short name "${slug}". Rename one of them.`);
    }
    const code = readFileSync(join(dir, file), 'utf8').replace(/^\ufeff/, '');
    const tags = parseTags(code);
    for (const [tag, check] of [['added', validDate], ['bpm', validBpm], ['video', validUrl]]) {
      if (tags[tag] && !check(tags[tag])) warn(`songs/${file}: @${tag} is not valid, so it is left out`);
    }
    songs.set(slug, {
      slug,
      file,
      code,
      title: withoutLinks(tags.title) || titleFromSlug(slug),
      original: withoutLinks(tags.original),
      key: tags.key ?? '',
      bpm: validBpm(tags.bpm),
      video: validUrl(tags.video),
      details: tags.details ?? '',
      added: validDate(tags.added) || fileDate(root, `songs/${file}`),
    });
  }
  const order = (s) => `${s.added} ${s.slug}`;
  return [...songs.values()]
    .sort((a, b) => (order(a) < order(b) ? -1 : 1))
    .map((s, i) => ({ ...s, number: String(i + 1).padStart(2, '0') }));
}
