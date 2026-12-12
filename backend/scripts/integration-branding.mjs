// Integration test for the white-label branding API. Run: `npm run test:branding` (needs DATABASE_URL).
// Uses throwaway @bk.test users, applies the (idempotent) schema, and restores the branding row afterwards.
// Refuses to run if a real customised branding already exists (set FORCE=1 to override - that row would be deleted).
import 'dotenv/config';
import http from 'node:http';
import pg from 'pg';
import { migrate } from './migrate.js';
import { sslFor, query } from '../src/db.js';
import { signToken } from '../src/auth.js';
import { idPrefix } from '../src/branding.js';
import { makeTesterId } from '../src/inviteCore.js';
import { certCode } from '../src/util.js';

process.env.VITEST = '1'; // index.js: do not auto-listen
const { default: app } = await import('../src/index.js');

const PNG_1x1 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
let fails = 0;
const ok = (c, msg) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${msg}`); if (!c) fails++; };

const mig = new pg.Client({ connectionString: process.env.DATABASE_URL, ssl: sslFor(process.env.DATABASE_URL) });
await mig.connect(); await migrate(mig); await mig.end();

const existing = (await query('SELECT app_name, org_name, theme, (logo IS NOT NULL) AS has_logo FROM app_settings WHERE id=1')).rows[0];
if (existing && (existing.app_name || existing.org_name || existing.theme || existing.has_logo) && process.env.FORCE !== '1') {
  console.error('A real customised branding exists - refusing to run (it would be wiped). Use FORCE=1 on a scratch DB only.'); process.exit(2);
}

const server = http.createServer(app).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;
const mk = async (role) => (await query("INSERT INTO users (name,email,password_hash,role,active) VALUES ($1,$2,'x',$3,true) RETURNING id,name,role", [`Brand ${role}`, `brand-${role}-${Date.now()}@bk.test`, role])).rows[0];
const admin = await mk('admin'), proctor = await mk('proctor');
const H = (u) => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${signToken(u)}` });
const call = (m, p, body, u) => fetch(base + p, { method: m, headers: u ? H(u) : { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });

try {
  let r = await call('GET', '/api/branding'); let j = await r.json();
  ok(r.status === 200 && j.app_name === 'Proctora' && j.theme === null && j.logo_url === null && j.customised === false, 'public GET returns the Proctora defaults when nothing is set');
  ok(/must-revalidate/.test(r.headers.get('cache-control') || '') && !!r.headers.get('etag'), 'public GET always revalidates via ETag (a saved change is never hidden by a stale cache)');
  const tag = r.headers.get('etag');
  r = await fetch(base + '/api/branding', { headers: { 'If-None-Match': tag } });
  ok(r.status === 304, 'ETag revalidation answers 304');
  r = await call('GET', '/api/branding/logo'); ok(r.status === 404, 'no logo -> 404');

  ok((await call('PUT', '/api/admin/branding', { app_name: 'X Co' })).status === 401, 'PUT without login -> 401');
  ok((await call('PUT', '/api/admin/branding', { app_name: 'X Co' }, proctor)).status === 403, 'PUT as proctor -> 403');
  ok((await call('POST', '/api/admin/branding/reset', {}, proctor)).status === 403, 'reset as proctor -> 403');

  const bad = async (body, label, code = 400) => { const x = await call('PUT', '/api/admin/branding', body, admin); ok(x.status === code, `${label} -> ${code} (got ${x.status})`); };
  await bad({}, 'empty body');
  await bad({ app_name: 'x' }, 'too-short name');
  await bad({ org_name: 'a'.repeat(80) }, 'too-long org name');
  await bad({ theme: { primary: 'red', secondary: '#1f6688', accent: '#0bd37a' } }, 'non-hex colour');
  await bad({ theme: { primary: '#112233', secondary: '#1f6688' } }, 'missing accent');
  await bad({ theme: 'blue' }, 'theme not object');
  await bad({ logo: 'data:image/svg+xml;base64,PHN2Zz48c2NyaXB0Pg==' }, 'SVG logo rejected');
  await bad({ logo: 'data:image/png;base64,AAAA' }, 'fake PNG bytes rejected');
  await bad({ logo: 'data:image/png;base64,' + Buffer.alloc(400 * 1024, 1).toString('base64') }, 'oversized logo', 413);

  r = await call('PUT', '/api/admin/branding', { app_name: 'Acme <b>Test</b>  Hub', short_name: 'ACME', org_name: 'Acme Corp', cert_title: 'Acme Skills Assessment', theme: { primary: '#6a1b9a', secondary: '#8e24aa', accent: '#ffb300' }, logo: `data:image/png;base64,${PNG_1x1}` }, admin);
  j = await r.json();
  ok(r.status === 200 && j.app_name === 'Acme b Test /b Hub', 'update saved; angle brackets stripped and spaces collapsed');
  ok(j.theme?.primary === '#6a1b9a' && j.customised === true && /^\/api\/branding\/logo\?v=\d+$/.test(j.logo_url), 'theme + versioned logo url returned');
  r = await call('GET', j.logo_url);
  const buf = Buffer.from(await r.arrayBuffer());
  ok(r.status === 200 && r.headers.get('content-type') === 'image/png' && buf.length > 20, 'logo served as image/png');
  ok(r.headers.get('cross-origin-resource-policy') === 'cross-origin', 'logo is embeddable cross-origin (Vercel -> Render)');
  ok(/immutable/.test(r.headers.get('cache-control') || ''), 'logo is cached immutably (versioned URL)');
  ok(r.headers.get('x-content-type-options') === 'nosniff', 'logo has nosniff');

  r = await call('PUT', '/api/admin/branding', { theme: null }, admin); j = await r.json();
  ok(r.status === 200 && j.theme === null && j.app_name.includes('Acme') && j.logo_url, 'clearing the theme keeps the other fields');
  const v1 = Number(/v=(\d+)/.exec(j.logo_url)[1]);
  r = await call('PUT', '/api/admin/branding', { logo: null }, admin); j = await r.json();
  ok(r.status === 200 && j.logo_url === null && (await call('GET', '/api/branding/logo')).status === 404, 'logo can be removed');
  r = await call('PUT', '/api/admin/branding', { logo: `data:image/png;base64,${PNG_1x1}` }, admin); j = await r.json();
  ok(Number(/v=(\d+)/.exec(j.logo_url)[1]) > v1, 'logo version increases so caches refresh');

  ok(await idPrefix() === 'ACME' && /^ACME-T-[A-Z2-9]{6}$/.test(makeTesterId(await idPrefix())) && /^ACME-\d{4}-[A-Z2-9]{6}$/.test(certCode(await idPrefix())), 'tester ids and certificate codes use the short name');
  await call('PUT', '/api/admin/branding', { short_name: 'a-b c!' }, admin);
  ok(await idPrefix() === 'ABC', 'id prefix keeps only letters and digits');

  r = await call('POST', '/api/admin/branding/reset', {}, admin); j = await r.json();
  ok(r.status === 200 && j.app_name === 'Proctora' && j.theme === null && j.logo_url === null && j.customised === false, 'reset restores the Proctora defaults');
  ok(await idPrefix() === 'PROCTORA' && /^PROCTORA-T-/.test(makeTesterId(await idPrefix())), 'default id prefix is PROCTORA again');
  const a = (await query("SELECT action, meta FROM audit_logs WHERE actor_id=$1 AND action LIKE 'branding.%' ORDER BY id", [admin.id])).rows;
  ok(a.some((x) => x.action === 'branding.update') && a.some((x) => x.action === 'branding.reset'), 'changes are audit-logged');
  ok(!JSON.stringify(a).includes('iVBOR'), 'audit log never contains image data');
} catch (e) {
  console.error('ERROR', e); fails++;
} finally {
  server.close();
  await query('DELETE FROM audit_logs WHERE actor_id = ANY($1::uuid[])', [[admin.id, proctor.id]]).catch(() => {});
  await query("UPDATE app_settings SET updated_by=NULL WHERE updated_by = ANY($1::uuid[])", [[admin.id, proctor.id]]).catch(() => {});
  await query('DELETE FROM users WHERE id = ANY($1::uuid[])', [[admin.id, proctor.id]]);
  await query('DELETE FROM app_settings WHERE id=1'); // back to the pristine "no row" state
  const left = (await query("SELECT count(*)::int n FROM users WHERE email LIKE '%@bk.test'")).rows[0].n;
  console.log(`cleanup done; leftover @bk.test users: ${left}`);
  console.log(fails ? `\n${fails} check(s) FAILED` : '\nAll branding API checks passed');
  process.exit(fails ? 1 : 0);
}
