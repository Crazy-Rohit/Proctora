import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { API_URL } from '../api.js';
import { derivePalette } from '../theme/derive.js';

/**
 * White-label branding: organisation name, logo and colour theme, stored in the database and edited by the admin
 * (Settings page). Everything is public data, so the login / invite / verify pages are themed before anyone signs in.
 *
 * Start-up is flash-free: the last known branding is cached in localStorage and applied by a tiny inline script in
 * index.html before the first paint; this provider then refreshes it from the API in the background.
 */
export const DEFAULT_BRANDING = Object.freeze({
  app_name: 'HPAI Assessment',
  short_name: 'HPAI',
  org_name: 'Healthplans.ai',
  cert_title: 'HPAI Testing Assessment',
  theme: null,
  logo_url: null,
  customised: false,
});

export const BRAND_CACHE_KEY = 'hpai_brand_v1';
const DEFAULT_FAVICON = '/logo-192.png';
const Ctx = createContext(null);

const readCache = () => { try { return JSON.parse(localStorage.getItem(BRAND_CACHE_KEY) || 'null'); } catch { return null; } };
const writeCache = (obj) => { try { localStorage.setItem(BRAND_CACHE_KEY, JSON.stringify(obj)); } catch { /* private mode: the cache is only an optimisation */ } };

const absoluteLogo = (b) => (b?.logo_url ? `${API_URL}${b.logo_url}` : null);

let appliedVars = new Set(); // names currently set inline on <html>, so a reset can remove exactly those
function applyToDocument(b, palette) {
  const root = document.documentElement;
  const next = palette.isDefault ? {} : palette.vars;
  for (const name of appliedVars) if (!(name in next)) root.style.removeProperty(name);
  for (const [name, value] of Object.entries(next)) root.style.setProperty(name, value);
  appliedVars = new Set(Object.keys(next));

  document.title = b.app_name;
  const logo = absoluteLogo(b);
  const link = document.querySelector('link[rel="icon"]');
  if (link) { link.setAttribute('href', logo || DEFAULT_FAVICON); link.setAttribute('type', 'image/png'); }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', palette.vars['--navy']);
}

export function BrandingProvider({ children }) {
  const [branding, setBrandingState] = useState(() => ({ ...DEFAULT_BRANDING, ...(readCache()?.branding || {}) }));
  const [loaded, setLoaded] = useState(false);
  const palette = useMemo(() => derivePalette(branding.theme), [branding.theme]);

  useEffect(() => {
    applyToDocument(branding, palette);
    writeCache({ branding, vars: palette.isDefault ? {} : palette.vars, themeColor: palette.vars['--navy'], logo: absoluteLogo(branding) });
  }, [branding, palette]);

  // Refresh from the server once per page load. A plain GET (no auth header) avoids a CORS preflight; 'no-cache' makes the browser
  // revalidate with the ETag (a tiny 304), so a just-saved change is never hidden behind a stale cached copy.
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/branding`, { cache: 'no-cache' });
        if (!res.ok) return;
        const data = await res.json();
        if (alive && data && typeof data.app_name === 'string') setBrandingState({ ...DEFAULT_BRANDING, ...data });
      } catch { /* server asleep or offline: keep the cached / default branding */ } finally { if (alive) setLoaded(true); }
    })();
    return () => { alive = false; };
  }, []);

  /** Used by the Settings page right after a save (the API answers with the saved branding). */
  const setBranding = useCallback((b) => setBrandingState({ ...DEFAULT_BRANDING, ...b }), []);

  const value = useMemo(() => {
    const logoUrl = absoluteLogo(branding);
    return { ...branding, palette, loaded, logoUrl, logoSmall: logoUrl || '/logo-192.png', logoLarge: logoUrl || '/logo.png', setBranding };
  }, [branding, palette, loaded, setBranding]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useBranding = () => useContext(Ctx) || { ...DEFAULT_BRANDING, palette: derivePalette(null), loaded: false, logoUrl: null, logoSmall: '/logo-192.png', logoLarge: '/logo.png', setBranding() {} };
