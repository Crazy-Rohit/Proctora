import { query } from './db.js';
import { HttpError } from './util.js';

/** Built-in defaults = the original HPAI identity. A NULL column in app_settings falls back to these. */
export const BRANDING_DEFAULTS = Object.freeze({
  app_name: 'HPAI Assessment',
  short_name: 'HPAI',
  org_name: 'Healthplans.ai',
  cert_title: 'HPAI Testing Assessment',
});

export const LOGO_MAX_BYTES = 300 * 1024;
export const LOGO_MAX_PX = 1024;
const HEX = /^#[0-9a-f]{6}$/i;
const TEXT_LIMITS = { app_name: [2, 40], short_name: [2, 12], org_name: [2, 60], cert_title: [2, 60] };
const LABELS = { app_name: 'App name', short_name: 'Short name', org_name: 'Organisation name', cert_title: 'Certificate title' };

/** Collapse whitespace, drop control characters and angle brackets, enforce length. React escapes on output; this keeps the data tidy. */
export function cleanText(field, v) {
  const [min, max] = TEXT_LIMITS[field];
  const s = String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim();
  if (s.length < min || s.length > max) throw new HttpError(400, `${LABELS[field]} must be ${min}-${max} characters`);
  return s;
}

export function cleanTheme(t) {
  if (t === null) return null;
  if (!t || typeof t !== 'object') throw new HttpError(400, 'theme must be an object or null');
  const out = {};
  for (const k of ['primary', 'secondary', 'accent']) {
    if (!HEX.test(String(t[k] || ''))) throw new HttpError(400, `theme.${k} must be a colour like #1f6688`);
    out[k] = String(t[k]).toLowerCase();
  }
  return out;
}

/**
 * Accepts a PNG data URL (the browser resizes/normalises every upload to PNG, so SVG - which can carry scripts - is never stored).
 * Verifies the real PNG signature and IHDR dimensions rather than trusting the declared type.
 */
export function parseLogo(dataUrl) {
  const m = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ''));
  if (!m) throw new HttpError(400, 'Logo must be a PNG image');
  const buf = Buffer.from(m[1], 'base64');
  if (buf.length > LOGO_MAX_BYTES) throw new HttpError(413, `Logo is too large (max ${LOGO_MAX_BYTES / 1024} KB after resizing)`);
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 33 || !buf.subarray(0, 8).equals(sig) || buf.subarray(12, 16).toString('latin1') !== 'IHDR') throw new HttpError(400, 'That file is not a valid PNG image');
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
  if (!w || !h || w > LOGO_MAX_PX || h > LOGO_MAX_PX) throw new HttpError(400, `Logo must be at most ${LOGO_MAX_PX}x${LOGO_MAX_PX} pixels`);
  return buf;
}

/** Prefix for generated ids (tester ids, certificate codes): the short name, upper-case letters/digits only. Default 'HPAI'. */
export async function idPrefix() {
  const b = await loadBranding();
  return String(b.short_name || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'HPAI';
}

let cached = null; // one tiny row; refreshed on every write and at most every 30 s otherwise
let cachedAt = 0;
export const dropBrandingCache = () => { cached = null; };

export async function loadBranding() {
  if (cached && Date.now() - cachedAt < 30_000) return cached;
  const row = (await query('SELECT app_name, short_name, org_name, cert_title, theme, logo_version, (logo IS NOT NULL) AS has_logo, updated_at FROM app_settings WHERE id=1')).rows[0];
  const v = row?.logo_version || 0;
  cached = {
    app_name: row?.app_name || BRANDING_DEFAULTS.app_name,
    short_name: row?.short_name || BRANDING_DEFAULTS.short_name,
    org_name: row?.org_name || BRANDING_DEFAULTS.org_name,
    cert_title: row?.cert_title || BRANDING_DEFAULTS.cert_title,
    theme: row?.theme || null,
    logo_url: row?.has_logo ? `/api/branding/logo?v=${v}` : null,
    customised: !!row && !!(row.app_name || row.short_name || row.org_name || row.cert_title || row.theme || row.has_logo),
    updated_at: row?.updated_at || null,
  };
  cachedAt = Date.now();
  return cached;
}
