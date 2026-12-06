import { Router } from 'express';
import crypto from 'node:crypto';
import { query } from '../db.js';
import { requireAuth, requireRole } from '../auth.js';
import { asyncHandler, HttpError, audit } from '../util.js';
import { loadBranding, dropBrandingCache, cleanText, cleanTheme, parseLogo } from '../branding.js';

/** Public: login / invite / verify pages need the organisation's look before anyone signs in. Contains no secrets. */
export const publicBranding = Router();

publicBranding.get('/', asyncHandler(async (req, res) => {
  const b = await loadBranding();
  const tag = `W/"${crypto.createHash('sha1').update(JSON.stringify(b)).digest('base64url').slice(0, 22)}"`;
  res.set('ETag', tag);
  // Always revalidate (a cheap 304 via the ETag): an admin who just saved must never be served the previous branding from a browser/CDN cache.
  res.set('Cache-Control', 'public, max-age=0, must-revalidate');
  if (req.headers['if-none-match'] === tag) return res.status(304).end();
  res.json(b);
}));

publicBranding.get('/logo', asyncHandler(async (req, res) => {
  const row = (await query('SELECT logo, logo_mime FROM app_settings WHERE id=1 AND logo IS NOT NULL')).rows[0];
  if (!row) throw new HttpError(404, 'No custom logo');
  // helmet defaults to same-origin; the frontend lives on another origin (Vercel) and must be able to show this image.
  res.set('Cross-Origin-Resource-Policy', 'cross-origin');
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('Content-Type', row.logo_mime || 'image/png');
  res.set('Cache-Control', 'public, max-age=31536000, immutable'); // the URL carries ?v=<logo_version>
  res.send(row.logo);
}));

/** Admin only. */
export const adminBranding = Router();
adminBranding.use(requireAuth, requireRole('admin'));

adminBranding.put('/', asyncHandler(async (req, res) => {
  const body = req.body || {};
  const sets = []; const params = []; const changed = [];
  const add = (col, val, key = col) => { params.push(val); sets.push(`${col}=$${params.length}`); if (key) changed.push(key); };
  for (const f of ['app_name', 'short_name', 'org_name', 'cert_title']) if (body[f] !== undefined) add(f, cleanText(f, body[f]));
  if (body.theme !== undefined) add('theme', body.theme === null ? null : JSON.stringify(cleanTheme(body.theme)));
  if ('logo' in body) {
    if (body.logo === null) { add('logo', null, 'logo'); add('logo_mime', null, null); }
    else { add('logo', parseLogo(body.logo), 'logo'); add('logo_mime', 'image/png', null); }
    sets.push('logo_version=app_settings.logo_version+1');
  }
  if (!sets.length) throw new HttpError(400, 'Nothing to update');
  params.push(req.user.id);
  await query('INSERT INTO app_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING');
  await query(`UPDATE app_settings SET ${sets.join(', ')}, updated_at=now(), updated_by=$${params.length} WHERE id=1`, params);
  dropBrandingCache();
  await audit(req.user.id, 'branding.update', 'app_settings', 1, { fields: changed }); // never log the image bytes
  res.set('Cache-Control', 'no-store');
  res.json(await loadBranding());
}));

adminBranding.post('/reset', asyncHandler(async (req, res) => {
  await query(
    `INSERT INTO app_settings (id) VALUES (1) ON CONFLICT (id) DO UPDATE
       SET app_name=NULL, short_name=NULL, org_name=NULL, cert_title=NULL, theme=NULL, logo=NULL, logo_mime=NULL,
           logo_version=app_settings.logo_version+1, updated_at=now(), updated_by=$1`, [req.user.id]);
  dropBrandingCache();
  await audit(req.user.id, 'branding.reset', 'app_settings', 1, {});
  res.set('Cache-Control', 'no-store');
  res.json(await loadBranding());
}));
