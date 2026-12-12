import { BASE_HEX, BASE_RGB } from './baseColors.js';
import { HEX6, clamp, contrast, ensureContrast, hexToHsl, hexToRgb, hslToHex, readableOn } from './color.js';

/**
 * Turns three brand colours into the complete set of CSS variables the UI uses.
 *
 * The stylesheet is written against the original HPAI palette (navy/blue brand family + a green accent). Instead of
 * hand-picking ~120 tints for every organisation, each original colour is moved onto the organisation's hue and
 * saturation while keeping its lightness. Backgrounds therefore stay light, text stays dark, and the relationships
 * between shades (cards, borders, shadows) stay exactly as designed. Contrast rules are re-checked afterwards.
 *
 *   primary   = dark brand colour: header, headings, dark panels        (family "p")
 *   secondary = mid brand colour: buttons, links, tints, borders        (family "s")
 *   accent    = highlight colour: success/CTA, live dots, progress      (family "a")
 */
/** The palette the stylesheets were originally written against (navy / blue / green). It is the engine's reference point and a preset. */
export const HPAI_THEME = Object.freeze({ primary: '#173f59', secondary: '#1f6688', accent: '#0bd37a' });
/** A neutral black / grey preset (the previous default). */
export const NEUTRAL_THEME = Object.freeze({ primary: '#111111', secondary: '#3a3a3a', accent: '#9e9e9e' });
/**
 * The Proctora look, picked from the logo (public/logo.png): deep navy, ocean blue and a bright cyan accent.
 *   primary = navy #0a4273 (the logo background), secondary = ocean blue (the eye body), accent = cyan (the eye rim, slightly deepened
 *   so it stays visible on white).
 * theme/base.css holds exactly derivePalette(DEFAULT_THEME) (`npm run gen:theme`; `npm run test:theme` fails if they drift).
 */
export const DEFAULT_THEME = Object.freeze({ primary: '#0a4273', secondary: '#186b96', accent: '#2bc4e6' });
export const isHex = (v) => HEX6.test(String(v || ''));

const BASE = { p: hexToHsl(HPAI_THEME.primary), s: hexToHsl(HPAI_THEME.secondary), a: hexToHsl(HPAI_THEME.accent) };
// original colours that are the anchors themselves / named tokens
const NAMED_P = { '#0f2c40': '--navy-deep', '#173044': '--ink' };
const NAMED_S = { '#a2cfe2': '--sky', '#55707f': '--muted', '#dce8ed': '--line', '#f8fbfc': '--surface' };
const NAMED_A = { '#089a58': '--green-dark', '#0bef91': '--green-hi', '#20d892': '--green-lo' };

/** Mixes a lightness-capped saturation: very light tints must stay subtle even for a very saturated brand colour. */
function capSat(s, l) { return clamp(s, 0, l >= 90 ? 70 : l >= 75 ? 82 : 100); }

function shiftFamily(baseHex, fam, anchor) {
  const b = hexToHsl(baseHex);
  const cur = anchor[fam]; const ref = BASE[fam];
  const ratio = ref.s > 0 ? cur.s / ref.s : 1;
  const s = capSat(ratio >= 1 ? b.s * (1 + (ratio - 1) * 0.6) : b.s * ratio, b.l);
  const h = (cur.h + (b.h - ref.h) + 360) % 360;
  let l = b.l; let out = hslToHex({ h, s, l });
  // Anything that was readable text/UI against white must stay readable (hue changes alter perceived lightness).
  const baseC = contrast(baseHex, '#ffffff');
  const need = Math.min(baseC, 4.5);
  if (baseC >= 3) { while (contrast(out, '#ffffff') < need - 0.005 && l > 3) { l -= 1; out = hslToHex({ h, s, l }); } }
  return out;
}

/**
 * @param {{primary:string, secondary:string, accent:string}|null} theme  null/invalid -> DEFAULT_THEME (the Proctora logo colours)
 * @returns {{ isDefault:boolean, vars:Record<string,string>, hex:Record<string,string>, notes:string[], anchors:{primary:string,secondary:string,accent:string} }}
 */
export function derivePalette(theme) {
  const valid = theme && isHex(theme.primary) && isHex(theme.secondary) && isHex(theme.accent);
  const t = valid ? { primary: theme.primary.toLowerCase(), secondary: theme.secondary.toLowerCase(), accent: theme.accent.toLowerCase() } : { ...DEFAULT_THEME };
  const isDefault = t.primary === DEFAULT_THEME.primary && t.secondary === DEFAULT_THEME.secondary && t.accent === DEFAULT_THEME.accent;
  const notes = [];

  // The anchors carry white text (header, buttons) or sit as links on white: keep them readable.
  const P = ensureContrast(t.primary, '#ffffff', 4.5);
  const S = ensureContrast(t.secondary, '#ffffff', 4.5);
  const A = t.accent;
  if (P !== t.primary) notes.push('Primary colour was darkened slightly so white text stays readable on it.');
  if (S !== t.secondary) notes.push('Secondary colour was darkened slightly so buttons and links stay readable.');
  if (contrast(A, '#ffffff') < 1.6) notes.push('The accent colour is very light and may be hard to see on white backgrounds.');
  if (contrast(P, S) < 1.15 && P === S) notes.push('Primary and secondary are identical, so the header and buttons will look flat. Pick two different shades.');

  const anchor = { p: hexToHsl(P), s: hexToHsl(S), a: hexToHsl(A) };
  const vars = {}; const hex = {};
  const put = (name, value) => { vars[name] = value; hex[name] = value; };

  put('--navy', P);
  put('--blue', S);
  put('--green', A);
  for (const [b, name] of Object.entries(NAMED_P)) put(name, shiftFamily(b, 'p', anchor));
  for (const [b, name] of Object.entries(NAMED_S)) put(name, shiftFamily(b, 's', anchor));
  for (const [b, name] of Object.entries(NAMED_A)) put(name, shiftFamily(b, 'a', anchor));

  for (const row of BASE_HEX) {
    if (vars[row.name]) continue;
    let v = shiftFamily(row.hex, row.fam, anchor);
    // Dark text that sits on accent surfaces (buttons, ticks): keep it readable on the accent colour.
    if (row.fam === 'a' && hexToHsl(row.hex).l < 20 && contrast(v, A) < 4.5) v = readableOn(A);
    put(row.name, v);
  }
  for (const row of BASE_RGB) {
    const k = row.fam === 'a' && row.rgb.join(',') === '11,211,122' ? hexToRgb(A) : hexToRgb(shiftFamily(rgbHex(row.rgb), row.fam, anchor));
    vars[row.name] = k.join(', ');
  }
  return { isDefault, vars, hex, notes, anchors: { primary: P, secondary: S, accent: A } };
}

const rgbHex = (rgb) => `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`;

/** Convenience for non-CSS consumers (PDF, canvas, Monaco): the resolved colour for a variable name like '--navy'. */
export const colorOf = (palette, name, fallback) => palette?.hex?.[name] || fallback;
