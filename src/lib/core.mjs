import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
export const IMAGES = JSON.parse(readFileSync(join(here, '../data/images.json'), 'utf8'));

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Current page context (relative URL prefix)
export const ctx = { prefix: '', path: '' };
export const u = (p = '') => {
  if (/^(https?:|tel:|mailto:|viber:|#)/.test(p)) return p;
  return (ctx.prefix || './') + p;
};
export const asset = (p) => u(p);

/** Responsive <img> from the image manifest */
export function img(key, { alt = '', sizes = '100vw', cls = '', eager = false, style = '' } = {}) {
  const v = IMAGES[key];
  if (!v) throw new Error('Unknown image ' + key);
  const big = v[v.length - 1];
  const srcset = v.map((x) => `${u('img/' + x.f)} ${x.w}w`).join(', ');
  const src = u('img/' + (v.length > 1 ? v[v.length - 1] : v[0]).f);
  return `<img src="${src}"${v.length > 1 ? ` srcset="${srcset}" sizes="${sizes}"` : ''} width="${big.w}" height="${big.h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const cropMarks = '<i class="cm cm--tl"></i><i class="cm cm--tr"></i><i class="cm cm--bl"></i><i class="cm cm--br"></i>';

/** Fabric photo with ink "printing" layer */
const INK_VARIANTS = [
  'object-position:50% 40%',
  'object-position:30% 70%;transform:scale(1.3) rotate(8deg)',
  'object-position:60% 20%;transform:scale(1.15) rotate(-12deg)',
  'object-position:50% 80%;transform:scale(1.6) rotate(180deg)',
  'object-position:40% 50%;transform:scaleX(-1)',
];
export function printImg(fabricKey, { alt = '', sizes = '20vw', variant = 0, auto = '', eager = false, cls = '' } = {}) {
  return `<div class="print${cls ? ' ' + cls : ''}"${auto ? ` data-autoprint="${auto}"` : ''}>${img(fabricKey, { alt, sizes, eager })}${img('ink', { alt: '', sizes, cls: 'print__ink', style: INK_VARIANTS[variant % INK_VARIANTS.length], eager })}</div>`;
}
