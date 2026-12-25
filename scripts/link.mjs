// Play links. Strudel reads the code from the part of the URL after "#".
// "~" means: UTF-8 code, compressed with deflate, written as base64url.
// Source: website/src/hashing.mjs in the Strudel repo.
import { deflateSync, inflateSync } from 'node:zlib';

const BASE = 'https://strudel.cc/#~';

export const playLink = (code) => BASE + deflateSync(Buffer.from(code, 'utf8'), { level: 9 }).toString('base64url');

export const linkToCode = (link) => inflateSync(Buffer.from(link.slice(BASE.length), 'base64url')).toString('utf8');

// Two computers can compress the same code to different bytes, and both links are correct.
// So the build keeps a link that is already in the README when it still holds the same code.
export function knownLinks(readme) {
  const links = new Map();
  for (const [link] of readme.matchAll(/https:\/\/strudel\.cc\/#~[\w-]+/g)) {
    try {
      links.set(linkToCode(link), link);
    } catch {
      // A damaged link is not reused.
    }
  }
  return links;
}
