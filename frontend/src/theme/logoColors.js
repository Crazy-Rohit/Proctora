import { clamp, ensureContrast, hslToHex, rgbToHsl } from './color.js';

/**
 * Picks brand colours from a logo.
 *  1. Sample the pixels (opaque, not near-white/black/grey) into 15-degree hue buckets weighted by how vivid they are.
 *  2. The strongest hue cluster is the brand colour; a clearly different second cluster becomes the accent.
 *  3. suggestTheme() turns those into primary (dark), secondary (mid) and accent, which derivePalette() then makes readable.
 * Deterministic: the same logo always gives the same suggestion.
 */
export function extractClusters(data, maxClusters = 3) {
  const BINS = 24; const bins = Array.from({ length: BINS }, () => ({ w: 0, s: 0, l: 0, hx: 0, hy: 0 }));
  let neutralDark = 0; let neutralN = 0;
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 200) continue;
    const { h, s, l } = rgbToHsl([data[i], data[i + 1], data[i + 2]]);
    if (l > 94) continue;                                  // white background
    if (s < 18 || l < 10) { if (l < 60) { neutralDark += l; neutralN++; } continue; } // greys / near-black: not a brand hue
    const w = (s / 100) * (1 - Math.abs(l - 50) / 60);     // vivid, mid-lightness pixels count most
    if (w <= 0) continue;
    const b = bins[Math.floor(h / (360 / BINS)) % BINS];
    b.w += w; b.s += s * w; b.l += l * w;
    b.hx += Math.cos((h * Math.PI) / 180) * w; b.hy += Math.sin((h * Math.PI) / 180) * w;
  }
  // smooth: a cluster is a bin plus its two neighbours
  const smooth = bins.map((b, i) => ({ i, w: b.w + 0.5 * (bins[(i + 1) % BINS].w + bins[(i + BINS - 1) % BINS].w) }));
  const used = new Set(); const out = [];
  for (const c of [...smooth].sort((x, y) => y.w - x.w)) {
    if (c.w <= 0 || out.length >= maxClusters) break;
    if ([...used].some((u) => Math.min(Math.abs(u - c.i), BINS - Math.abs(u - c.i)) < 3)) continue; // >= 45 degrees apart
    if (out.length && c.w < out[0].weight * 0.12) break;
    used.add(c.i);
    const members = [c.i - 1, c.i, c.i + 1].map((k) => bins[(k + BINS) % BINS]);
    const w = members.reduce((a, m) => a + m.w, 0);
    const hx = members.reduce((a, m) => a + m.hx, 0); const hy = members.reduce((a, m) => a + m.hy, 0);
    out.push({ h: ((Math.atan2(hy, hx) * 180) / Math.PI + 360) % 360, s: members.reduce((a, m) => a + m.s, 0) / w, l: members.reduce((a, m) => a + m.l, 0) / w, weight: w });
  }
  out.neutralL = neutralN ? neutralDark / neutralN : null;
  return out;
}

export const GREY_FALLBACK = { primary: '#111111', secondary: '#3a3a3a', accent: '#9e9e9e' }; // = DEFAULT_THEME

/** clusters -> { primary, secondary, accent } (hex). */
export function suggestTheme(clusters) {
  const c1 = clusters[0];
  if (!c1) {
    // Greyscale / monochrome logo: stay neutral and use the default accent.
    const l = clusters.neutralL;
    if (l == null) return { ...GREY_FALLBACK };
    return { primary: hslToHex({ h: 215, s: 18, l: clamp(l, 14, 26) }), secondary: hslToHex({ h: 215, s: 20, l: 34 }), accent: GREY_FALLBACK.accent };
  }
  const sat = clamp(c1.s, 38, 85);
  let primary; let secondary;
  if (c1.l < 32) { primary = hslToHex({ h: c1.h, s: sat, l: clamp(c1.l, 14, 26) }); secondary = hslToHex({ h: c1.h, s: sat, l: 36 }); }
  else { secondary = hslToHex({ h: c1.h, s: sat, l: clamp(c1.l, 32, 46) }); primary = hslToHex({ h: c1.h, s: clamp(sat * 0.9, 30, 78), l: 20 }); }
  let accent;
  const c2 = clusters[1];
  if (c2) accent = hslToHex({ h: c2.h, s: clamp(c2.s, 55, 92), l: clamp(c2.l, 40, 56) });
  else accent = c1.h >= 90 && c1.h <= 180 ? '#f59e0b' : '#0bd37a'; // single-colour logo: a green (or amber, when the brand itself is green)
  return { primary, secondary: ensureContrast(secondary, '#ffffff', 4.5), accent };
}

/** Convenience: ImageData-like {data} -> theme suggestion. */
export const themeFromPixels = (data) => suggestTheme(extractClusters(data));
