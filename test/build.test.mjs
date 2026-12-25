import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import { COLORWAYS, colorway, tape } from '../scripts/art.mjs';
import { build, esc, plain } from '../scripts/build.mjs';
import { linkToCode, playLink } from '../scripts/link.mjs';
import { parseTags, readSongs, slugify, validBpm, validDate, validUrl } from '../scripts/songs.mjs';

const FIXTURES = fileURLToPath(new URL('fixtures', import.meta.url));
const SCRIPT = fileURLToPath(new URL('../scripts/build.mjs', import.meta.url));
// Oldest first.
const SONGS = ['ode-to-joy', 'greensleeves', 'fur-elise', 'canon-in-d', 'twinkle', 'scarborough-fair', 'mountain-king', 'row-your-boat'];

const temp = [];
after(() => temp.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

/** A repo in a temporary folder with the first `count` fixture songs, plus `extra` files. */
function repo(count, extra = {}) {
  const root = mkdtempSync(join(tmpdir(), 'covers-'));
  temp.push(root);
  mkdirSync(join(root, 'songs'));
  cpSync(join(FIXTURES, 'README.md'), join(root, 'README.md'));
  for (const s of SONGS.slice(0, count)) cpSync(join(FIXTURES, 'songs', `${s}.js`), join(root, 'songs', `${s}.js`));
  for (const [name, code] of Object.entries(extra)) writeFileSync(join(root, 'songs', name), code);
  return root;
}
const readme = (root) => readFileSync(join(root, 'README.md'), 'utf8');
const run = (root, check = false) => build({ root, check, warn() {} });
const cards = (root) => [...readme(root).matchAll(/assets\/tapes\/([\w-]+)\.svg/g)].map((m) => m[1]);

test('tags: line form', () => {
  const tags = parseTags('// @title My Song\n// @by A B @key C major\n// @bpm: 90\nnote("c4") // @title Not this\n');
  assert.deepEqual(tags, { title: 'My Song', by: 'A B', key: 'C major', bpm: '90' });
});

test('tags: block form, with a details text on two lines', () => {
  const tags = parseTags('/*\r\n * @title My Song\r\n * @details one\r\n *   two\r\n * @key E minor\r\n */\r\ns("bd")');
  assert.deepEqual(tags, { title: 'My Song', details: 'one two', key: 'E minor' });
});

test('tags: the first value wins, and odd input does not crash', () => {
  assert.equal(parseTags('// @title One\n// @title Two').title, 'One');
  assert.equal(parseTags('// @title Live @home, me@key.example').title, 'Live @home, me@key.example');
  assert.deepEqual(parseTags('// @title\n// @key   \n/* @bpm'), {});
  assert.deepEqual(parseTags(''), {});
  assert.equal(parseTags('// @title a\u0000b\u202ec').title, 'a b c');
});

test('bad values are dropped', () => {
  assert.equal(validBpm('120 BPM'), '120');
  for (const bad of ['fast', '-3', '0', '99999', '1e2', '']) assert.equal(validBpm(bad), '', bad);
  assert.equal(validDate('2026-02-28'), '2026-02-28');
  for (const bad of ['2026-02-30', '2026-13-01', 'yesterday', '']) assert.equal(validDate(bad), '', bad);
  assert.equal(validUrl('https://example.com/a?b=1'), 'https://example.com/a?b=1');
  for (const bad of ['javascript:alert(1)', 'JAVASCRIPT:alert(1)', 'data:text/html,x', 'file:///etc/hosts', 'example.com', '']) {
    assert.equal(validUrl(bad), '', bad);
  }
});

test('a song with no tags still gets a title and a date', () => {
  const [song] = readSongs(repo(0, { 'my-first-song.js': 's("bd")' }));
  assert.equal(song.title, 'My First Song');
  assert.match(song.added, /^\d{4}-\d{2}-\d{2}$/);
});

test('files with "_" in front are ignored, and a file name that is not a slug still works', () => {
  assert.equal(slugify('Für Élise (Remix)'), 'fur-elise-remix');
  const warnings = [];
  const songs = readSongs(repo(0, { '_draft.js': '', 'notes.txt': '', 'My Song.js': '' }), (w) => warnings.push(w));
  assert.deepEqual(songs.map((s) => s.slug), ['my-song']);
  assert.equal(warnings.length, 1);
});

test('play link: the code comes back exactly', () => {
  for (const code of ['', 's("bd")\n', '// Café ♪ 音楽 🎹 “x”\r\n$: note("c4")\n', 'x + y & z\n'.repeat(4000)]) {
    const link = playLink(code);
    assert.match(link, /^https:\/\/strudel\.cc\/#~[\w-]+$/);
    assert.equal(linkToCode(link), code);
  }
});

test('escaping', () => {
  assert.equal(esc(`<b> & "x" 'y' | \`z\``), '&#60;b&#62; &#38; &#34;x&#34; &#39;y&#39; &#124; &#96;z&#96;');
  const evil = `<img src=x onerror="a"> & | \`b\` 'c' [d](javascript:e) *f* -->`;
  const root = repo(0, {
    'evil.js': `// @title ${evil}\n// @original ${evil}\n// @key <|\`>\n// @details ${evil}\n// @added 2026-01-01\n// @video javascript:alert(1)`,
    'fine.js': '// @added 2026-01-02\n// @video https://example.com/?a=1&b="><i>|`',
  });
  run(root);
  const text = readme(root);
  assert.ok(!text.includes('<img src=x') && !text.includes('javascript:') && !text.includes('<i>'));
  const row = text.split('\n').find((l) => l.startsWith('| 01 |'));
  assert.equal(row.split('|').length, 9, 'the row has 7 cells');
  assert.ok(row.endsWith('|  |'), 'the bad video link is left out');
  const svg = readFileSync(join(root, 'assets/tapes/evil.svg'), 'utf8');
  assert.ok(svg.includes('<title>&#60;img src=x') && !svg.includes('<img'));
});

for (const [count, expected] of [
  [0, ['_plain', '_first', '_plain']],
  [1, ['ode-to-joy', '_blank', '_plain']],
  [4, ['canon-in-d', 'fur-elise', 'greensleeves', 'ode-to-joy', '_blank', '_plain']],
  [8, ['row-your-boat', 'mountain-king', 'scarborough-fair', 'twinkle', 'canon-in-d', 'fur-elise']],
]) {
  test(`shelf with ${count} songs`, () => {
    const root = repo(count);
    run(root);
    assert.deepEqual(cards(root), expected);
    const text = readme(root);
    assert.equal((text.match(/^\| \d\d \|/gm) ?? []).length, count);
    assert.equal(text.includes('| Watch |'), count > 1, 'Watch shows only when a song has a video');
    assert.equal(text.includes('No tracks yet'), count === 0);
    assert.equal(text.includes('1. Click a tape'), count > 0, 'the steps show only when there is a tape to click');
    assert.equal(text.includes('The first tape is on its way.'), count === 0);
    for (const kept of ['Hand-written intro.', 'Hand-written middle.', 'Hand-written end.']) assert.ok(text.includes(kept));
    for (const file of cards(root)) assert.ok(existsSync(join(root, `assets/tapes/${file}.svg`)));
  });
}

test('a second build changes nothing', () => {
  const root = repo(8);
  assert.ok(run(root).changed.length > 0);
  assert.deepEqual(run(root).changed, []);
});

test('a link with other compressed bytes but the same code stays', () => {
  const root = repo(1);
  run(root);
  const code = readFileSync(join(root, 'songs/ode-to-joy.js'), 'utf8');
  const other = `https://strudel.cc/#~${deflateSync(code, { level: 0 }).toString('base64url')}`;
  writeFileSync(join(root, 'README.md'), readme(root).replaceAll(playLink(code), other));
  assert.deepEqual(run(root, true).changed, []);
});

test('the tape of a removed song is deleted', () => {
  const root = repo(2);
  run(root);
  rmSync(join(root, 'songs/greensleeves.js'));
  assert.ok(run(root, true).changed.includes('assets/tapes/greensleeves.svg'));
  run(root);
  assert.deepEqual(readdirSync(join(root, 'assets/tapes')).sort(), ['_blank.svg', '_first.svg', '_plain.svg', 'ode-to-joy.svg']);
});

test('--check fails when a file is out of date and writes nothing', () => {
  const root = repo(1);
  const cli = (...args) => spawnSync(process.execPath, [SCRIPT, '--root', root, ...args], { encoding: 'utf8' });
  const before = readme(root);
  assert.equal(cli('--check').status, 1);
  assert.equal(readme(root), before);
  assert.equal(cli().status, 0);
  assert.equal(cli('--check').status, 0);
});

test('a missing or double marker stops the build', () => {
  const root = repo(1);
  const text = readme(root);
  writeFileSync(join(root, 'README.md'), text.replace('<!-- tracks:end -->', ''));
  assert.throws(() => run(root), /tracks:end/);
  assert.equal(existsSync(join(root, 'assets')), false, 'nothing is written');
  writeFileSync(join(root, 'README.md'), `${text}<!-- shelf:start -->`);
  assert.throws(() => run(root), /shelf:start/);
});

test('a large README gives a warning, and one that is too large for GitHub stops the build', () => {
  const root = repo(0);
  const text = readme(root);
  writeFileSync(join(root, 'README.md'), text + 'x'.repeat(401 * 1024));
  const warnings = [];
  build({ root, warn: (w) => warnings.push(w) });
  assert.match(warnings.join(), /README\.md is \d+ KB/);
  const large = text + 'x'.repeat(500 * 1024);
  writeFileSync(join(root, 'README.md'), large);
  assert.throws(() => run(root), /too big for GitHub.*Tell Michael: short links are the fix/);
  assert.equal(readme(root), large, 'nothing is written');
});

test('tag values are broken up where GitHub would start a link', () => {
  assert.equal(plain('www.evil.example'), 'www&#8288;.evil.example');
  assert.equal(plain('me@evil.example'), 'me&#64;&#8288;evil.example');
  assert.equal(plain('HTTPS://evil.example'), 'HTTPS&#58;&#8288;//evil.example');
  assert.equal(plain('Suite: No. 1'), 'Suite&#58; No. 1');
  const root = repo(0, {
    'x.js': '// @title WWW.evil.example\n// @original www.evil.example\n// @key me@evil.example\n// @details https://evil.example\n',
  });
  run(root);
  const row = readme(root).split('\n').find((l) => l.startsWith('| 01 |')).replace(/ alt="[^"]*"/, '');
  assert.doesNotMatch(row, /www\.|@evil|(?:&#58;|:)\/\/evil/i);
});

test('each Watch link has a name that makes sense alone', () => {
  const root = repo(2);
  run(root);
  assert.ok(readme(root).includes('aria-label="Watch Greensleeves">Watch</a>'));
});

test('every picture in the real README has alt text', () => {
  const text = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  for (const [img] of text.matchAll(/<img [^>]*>/g)) assert.match(img, / alt="[^"]+"/);
});

test('tags: a title in quotes at the start of a comment', () => {
  assert.deepEqual(parseTags('// "Hey Hoo" @by Sam'), { title: 'Hey Hoo', by: 'Sam' });
  assert.equal(parseTags('/* "Hey Hoo"\n @key C major */').title, 'Hey Hoo');
  assert.equal(parseTags('// "Hey Hoo"\n// @title Real Title').title, 'Real Title');
  assert.deepEqual(parseTags('// "c4 e4" is the first bar'), {});
});

test('@by is never shown', () => {
  const root = repo(0, { 'x.js': '// @title X\n// @by Somebody Else\n' });
  run(root);
  const shown = readme(root) + readFileSync(join(root, 'assets/tapes/x.svg'), 'utf8');
  assert.doesNotMatch(shown, /Somebody|Cover by|originally by/);
});

test('a song in a folder gives a warning that says where to move it', () => {
  const root = repo(1);
  mkdirSync(join(root, 'songs/my-tune'));
  writeFileSync(join(root, 'songs/my-tune/song.js'), 's("bd")');
  const warnings = [];
  assert.equal(readSongs(root, (w) => warnings.push(w)).length, 1);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /songs\/my-tune\/ is a folder.*to songs\/my-tune\.js/);
});

test('two files with the same short name stop the build', () => {
  const root = repo(0, { 'my-song.js': '', 'My Song.js': '' });
  assert.throws(() => run(root), /songs\/My Song\.js and songs\/my-song\.js/);
});

test('a large file with many open comments does not stall the parser', () => {
  const start = performance.now();
  parseTags('/* @title x\n'.repeat(200_000));
  parseTags(`// @title ${'<http:'.repeat(400_000)}`);
  parseTags(`// ${'"'.repeat(1_000_000)}`);
  parseTags(' '.repeat(2_000_000));
  assert.ok(performance.now() - start < 3000);
});

test('tapes: long titles stay on the label, and other scripts use a system font', () => {
  const song = { slug: 'x', original: 'Someone '.repeat(30).trim(), key: 'C# major '.repeat(9), bpm: '999.99' };
  for (const title of ['word '.repeat(60).trim(), 'W'.repeat(200)]) {
    const svg = tape({ ...song, title });
    // Outlines start with an absolute M. Every one has to start inside the 400 px picture.
    for (const [, x] of svg.matchAll(/M(-?[\d.]+)[ -]/g)) assert.ok(Number(x) >= 0 && Number(x) <= 380, x);
  }
  assert.match(tape({ ...song, title: '音楽 & more' }), /<text [^>]*>音楽 &#38; more<\/text>/);
});

test('tape colors: stable, all in use, and text has a contrast of 4.5 or more', () => {
  assert.equal(colorway('ode-to-joy').name, 'sky');
  const used = new Set(Array.from({ length: 200 }, (_, i) => colorway(`song-${i}`).name));
  assert.equal(used.size, COLORWAYS.length);
  const light = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [x, y] = [light(a), light(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
  };
  for (const c of COLORWAYS) assert.ok(contrast(c.side, c.shell) >= 4.5, `${c.name}: ${contrast(c.side, c.shell).toFixed(2)}`);
});
