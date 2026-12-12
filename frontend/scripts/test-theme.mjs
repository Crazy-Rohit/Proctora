// Unit checks for the white-label theme engine (no browser needed). Run: `npm run test:theme`
import fs from 'node:fs';
import { derivePalette, DEFAULT_THEME, HPAI_THEME, NEUTRAL_THEME } from '../src/theme/derive.js';
import { BASE_HEX, BASE_RGB } from '../src/theme/baseColors.js';
import { contrast, hexToHsl, hexToRgb, rgbToHex } from '../src/theme/color.js';
import { extractClusters, suggestTheme, GREY_FALLBACK } from '../src/theme/logoColors.js';

let fails = 0;
const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) fails++; };

// ---- 1. the HPAI preset reproduces the original palette exactly (the engine's reference), and the default is the grey / black theme
const d = derivePalette(HPAI_THEME);
const worst = Math.max(0, ...BASE_HEX.map((r) => Math.max(...hexToRgb(r.hex).map((v, i) => Math.abs(v - hexToRgb(d.vars[r.name])[i])))));
ok(worst === 0, `HPAI preset reproduces every original colour (max channel delta ${worst})`);
ok(BASE_RGB.every((r) => d.vars[r.name] === r.rgb.join(', ')), 'HPAI preset reproduces every rgba() base triple');
const def = derivePalette(DEFAULT_THEME);
ok(!d.isDefault && d.notes.length === 0, 'HPAI preset is a normal theme without notes');
ok(def.isDefault && def.notes.length === 0, 'default theme is flagged default with no notes');
ok(derivePalette(null).isDefault && derivePalette({ primary: 'x' }).isDefault, 'null / invalid themes fall back to the default');
const sat = (h) => hexToHsl(h).s;
const neutral = derivePalette(NEUTRAL_THEME);
ok(Object.values(neutral.hex).every((h) => sat(h) < 1), 'Neutral preset is pure grey (no hue anywhere)');
ok(def.anchors.primary === '#0a4273' && def.anchors.accent === '#2bc4e6', 'default theme uses the Proctora logo colours unchanged (no contrast adjustment needed)');
ok(contrast(def.vars['--navy'], '#ffffff') >= 9 && contrast(def.vars['--blue'], '#ffffff') >= 5 && contrast(def.vars['--muted'], '#ffffff') >= 4.5 && contrast(def.vars['--ink'], '#ffffff') >= 10, 'default: white text on navy / blue, muted and body text are readable');
ok(['--b-06361f', '--b-073526', '--b-06402a'].every((k) => contrast(def.vars[k], def.vars['--green']) >= 4.5), 'default: dark text on the cyan accent is readable');
// base.css (the no-JS first paint) must equal the derived default, otherwise the first frame would differ from the themed app
const css = fs.readFileSync(new URL('../src/theme/base.css', import.meta.url), 'utf8');
const inCss = Object.fromEntries([...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
const drift = Object.entries(def.vars).filter(([k, val]) => inCss[k] !== val ).map(([k]) => k);
ok(drift.length === 0, `theme/base.css equals the derived default palette${drift.length ? ` (run npm run gen:theme; drift: ${drift.slice(0, 5)})` : ''}`);

// ---- 2. readable for awkward organisation colours
const themes = {
  red: ['#b71c1c', '#e53935', '#ffb300'], purple: ['#4a148c', '#8e24aa', '#00e5ff'], orange: ['#e65100', '#ff9800', '#2e7d32'], yellow: ['#ffeb3b', '#fdd835', '#ffd600'],
  grey: ['#222222', '#555555', '#999999'], teal: ['#004d40', '#00897b', '#ff5722'], pink: ['#880e4f', '#d81b60', '#76ff03'], mono: ['#000000', '#111111', '#ffffff'], same: ['#1a237e', '#1a237e', '#1a237e'],
};
for (const [n, [p, s, a]] of Object.entries(themes)) {
  const x = derivePalette({ primary: p, secondary: s, accent: a }); const v = x.vars; const W = '#ffffff';
  const good = contrast(v['--navy'], W) >= 4.5 && contrast(v['--blue'], W) >= 4.5 && contrast(v['--ink'], W) >= 7 && contrast(v['--muted'], W) >= 4
    && contrast(v['--surface'], '#173044') >= 7 && contrast(v['--green-dark'], W) >= 3.3
    && ['--b-06361f', '--b-073526', '--b-06402a'].every((k) => contrast(v[k], a) >= 4.5);
  ok(good, `${n}: header/button/text/accent colours stay readable`);
}
ok(derivePalette({ primary: '#ffeb3b', secondary: '#fdd835', accent: '#ffd600' }).notes.length >= 1, 'a too-light primary produces a note for the admin');

// ---- 3. colours from a logo (synthetic pixels)
const px = (w, h, f) => { const a = new Uint8ClampedArray(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const [r, g, b, al] = f(x, y); const o = (y * w + x) * 4; a[o] = r; a[o + 1] = g; a[o + 2] = b; a[o + 3] = al; } return a; };
const teal = [0, 137, 123, 255]; const orange = [255, 112, 67, 255];
const two = suggestTheme(extractClusters(px(100, 60, (x, y) => (x < 60 ? teal : y < 30 ? orange : [255, 255, 255, 255]))));
const hue = (h) => hexToHsl(h).h;
ok(hue(two.secondary) > 160 && hue(two.secondary) < 185, `two-colour logo: secondary follows the dominant teal (${Math.round(hue(two.secondary))}°)`);
ok(hue(two.accent) > 5 && hue(two.accent) < 30, `two-colour logo: accent follows the second colour, orange (${Math.round(hue(two.accent))}°)`);
ok(hexToHsl(two.primary).l < 30, 'primary is a dark shade of the brand colour');
const again = suggestTheme(extractClusters(px(100, 60, (x, y) => (x < 60 ? teal : y < 30 ? orange : [255, 255, 255, 255]))));
ok(JSON.stringify(again) === JSON.stringify(two), 'suggestion is deterministic');
const one = suggestTheme(extractClusters(px(50, 50, () => [200, 30, 60, 255])));
ok(hue(one.secondary) > 335 || hue(one.secondary) < 355, `single-colour logo keeps its hue (${Math.round(hue(one.secondary))}°)`);
ok(one.accent === '#0bd37a', 'single-colour (non-green) logo gets the default green accent');
const green = suggestTheme(extractClusters(px(50, 50, () => [20, 160, 80, 255])));
ok(green.accent === '#f59e0b', 'single green logo gets an amber accent (so accent differs from brand)');
const grey = suggestTheme(extractClusters(px(50, 50, (x) => (x < 25 ? [40, 40, 40, 255] : [255, 255, 255, 255]))));
ok(hexToHsl(grey.primary).s < 30 && grey.accent === GREY_FALLBACK.accent, 'greyscale logo stays neutral');
const blank = suggestTheme(extractClusters(px(20, 20, () => [0, 0, 0, 0])));
ok(JSON.stringify(blank) === JSON.stringify(GREY_FALLBACK), 'transparent/empty image falls back safely');
ok(contrast(two.secondary, '#ffffff') >= 4.5, 'suggested secondary already passes contrast on white');
ok(rgbToHex(hexToRgb('#0a7b6f')) === '#0a7b6f', 'hex round-trips');

console.log(fails ? `\n${fails} check(s) FAILED` : '\nAll theme checks passed');
process.exit(fails ? 1 : 0);
