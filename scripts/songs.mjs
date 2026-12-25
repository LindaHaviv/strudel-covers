// Reads songs/<slug>.js and the comment tags at the top of each file.
// Tag format: https://strudel.cc/learn/metadata/. Never trust the values: each one is checked here.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const TAGS = 'title|by|original|key|bpm|added|video|details|license|url|genre|album|tag';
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
    value = clean(value);
    if (value && !Object.hasOwn(tags, m[1])) tags[m[1]] = value;
  });
}

/** The first value of each tag, from comments that start a line. */
export function parseTags(code) {
  const tags = {};
  for (const [, line, block] of code.replace(/\r\n?/g, '\n').matchAll(/^[ \t]*(?:\/\/(.*)|\/\*([\s\S]*?)\*\/)/gm)) {
    readTags(line ?? block.replace(/^[ \t]*\*+/gm, ''), tags);
  }
  return tags;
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

const withoutLinks = (s = '') => clean(s.replace(/<https?:[^>]*>/g, ''));

/** All songs, first added first. Each one has its track number. */
export function readSongs(root, warn = console.warn) {
  const dir = join(root, 'songs');
  if (!existsSync(dir)) return [];
  const songs = new Map();
  const files = readdirSync(dir, { withFileTypes: true })
    .filter((f) => f.isFile() && f.name.endsWith('.js') && !/^[_.]/.test(f.name))
    .map((f) => f.name)
    .sort();
  for (const file of files) {
    const name = file.slice(0, -3);
    const slug = slugify(name);
    if (slug !== name) warn(`songs/${file}: use small letters, numbers and dashes in the file name, like ${slug}.js`);
    if (songs.has(slug)) {
      warn(`songs/${file}: skipped, because ${songs.get(slug).file} has the same short name`);
      continue;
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
      by: withoutLinks(tags.by),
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
