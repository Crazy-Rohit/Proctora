# White-label branding (name, logo, colours)

One deployment serves **one organisation**. Its name, logo and colour theme are set by the admin in the app
(**Admin → Settings**), stored in the database, and applied everywhere. Layout, features and marking never change.

## What the admin can set

| Setting | Where it appears |
|---|---|
| App name | header, login / invite / test screens, browser tab title, reset e-mails |
| Short name | certificate and tester-ID prefix (e.g. `ACME-T-4K7Q2M`, `ACME-2026-XXXXXX`), PDF file names |
| Organisation name | footer, certificate "Issued by", reset e-mails |
| Certificate / report title | result PDF, certificate, login footer, verify page |
| Logo (PNG/JPG/WebP) | header, login, invite, verify, test screen, favicon, PDFs |
| Three colours: primary / secondary / accent | the whole UI, charts, code-editor chrome, PDFs |

Admin flow: **Settings → Upload logo** (colours are suggested from it automatically) → adjust with the colour pickers
or a preset → check the **live preview** → **Save changes**. **Reset branding to defaults** restores the default look. The **HPAI** preset brings back the navy / blue / green colours.

## How it works

```
Admin Settings ──PUT /api/admin/branding──► app_settings (1 row, Supabase) ◄──GET /api/branding── every page (public)
                                                   │                                   │
                                          GET /api/branding/logo (PNG)        BrandingProvider (React)
                                                                          derivePalette(theme) -> CSS variables on <html>
```

- **Storage:** table `app_settings` (single row, `id = 1`). `NULL` columns mean "built-in Proctora defaults" (name `Proctora`, short name `PROCTORA`, issuer `Proctora`, title `Online Assessment`). The logo is a
  PNG stored as `bytea` (max 300 KB, 1024 px) and served from `GET /api/branding/logo?v=<logo_version>` with an
  immutable cache and `Cross-Origin-Resource-Policy: cross-origin` (the frontend is on another origin). Row-level
  security is enabled with no policies, so Supabase's public REST API cannot read it.
- **Public read:** `GET /api/branding` is unauthenticated (the login page needs it) and contains no secrets. It always
  revalidates via ETag (a 304 is a few bytes), so a just-saved change is never hidden by a cache.
- **Admin write:** `PUT /api/admin/branding` (partial update) and `POST /api/admin/branding/reset`; admin role only, input
  validated, every change audit-logged (`branding.update`, `branding.reset`; image bytes are never logged).
- **No flash of the old look:** the last known branding is cached in `localStorage` (`hpai_brand_v1`) and applied by a
  tiny inline script in `index.html` before first paint; the app then refreshes it from the API.
- **Logo safety:** the browser decodes the upload and re-encodes it as a PNG (max 512 px). SVG is refused (it can carry
  scripts). The server re-checks the PNG signature, dimensions and size, so nothing else can be stored.

## Theme engine (`frontend/src/theme/`)

The admin chooses only three colours. Every other shade (about 120 tints, borders, shadows, editor colours) is derived:

- `baseColors.js` lists every brand-coloured literal the stylesheets used, with its family (`p` dark brand, `s` mid/light
  brand, `a` accent). These are the engine's reference points (the original HPAI palette, `HPAI_THEME`).
- **Default look** (`DEFAULT_THEME`, nothing saved) is picked from the Proctora logo: primary navy `#0a4273` (the logo background),
  secondary ocean blue `#186b96` (the eye body), accent cyan `#2bc4e6` (the eye rim, slightly deepened so it stays visible on white).
  Other presets: `HPAI_THEME` (the original navy / blue / green, also the engine's reference) and `NEUTRAL_THEME` (black / grey). `theme/base.css` holds exactly `derivePalette(DEFAULT_THEME)` so the very
  first paint (no JavaScript) already has it. Change the default -> edit `DEFAULT_THEME` -> `npm --prefix frontend run gen:theme`
  (`test:theme` fails when `base.css` drifts).
- `derivePalette()` moves each original colour onto the organisation's hue and saturation **while keeping its
  lightness**, so backgrounds stay light and text stays dark. It then re-checks contrast (white text on the header and
  buttons >= 4.5:1, dark text on the accent, readable muted text) and returns notes the admin sees ("primary was
  darkened slightly so white text stays readable"). With the HPAI preset the result equals the original palette exactly.
- `logoColors.js` finds the dominant hue clusters of the logo (deterministic, no libraries) and proposes primary /
  secondary / accent. Greyscale and single-colour logos get safe fallbacks.
- `BrandingContext.jsx` applies the variables to `<html>`; the Settings preview applies them to one element only
  (`.theme-scope`), so nothing changes for anyone until **Save**.
- Semantic colours (success green, warning amber, error red, cloud-provider icon colours) intentionally do **not** follow the theme.

### Rules for developers

1. Never write a brand-coloured hex / `rgba()` in CSS. Use `var(--navy)`, `var(--blue)`, `var(--green)`, `var(--b-xxxxxx)` or
   `rgba(var(--rgb-r-g-b), a)`. If you need a new tint, add a row to `theme/baseColors.js` and its default to `theme/base.css`.
2. In JavaScript, read colours from the palette (`useBranding().palette.hex['--navy']`) or use `var(--…)` strings in `style` props.
3. Show names/logos through `useBranding()` (`app_name`, `short_name`, `org_name`, `cert_title`, `logoSmall`, `logoLarge`), never hard-coded.
4. `npm --prefix frontend run check:theme` fails when a brand-coloured literal creeps into a stylesheet.

## Tests

| Command | Covers |
|---|---|
| `npm --prefix backend run test:branding` | API: public read + ETag, admin-only writes, validation (colours, text, SVG/fake PNG/oversize logo), versioned logo, id prefixes, audit, reset |
| `npm --prefix frontend run test:theme` | HPAI preset = original palette exactly; Neutral preset is pure grey; the default theme is readable and `base.css` matches it; contrast for awkward themes; logo colour suggestion |
| `npm --prefix frontend run check:theme` | no hard-coded brand colours in the CSS |

## Deploying

- Run `npm run migrate` once (idempotent; it creates `app_settings`). The table is additive and old releases ignore it.
- Release the backend first, then the frontend. No new environment variables.
- Self-hosting for another organisation: deploy the same code with its own Supabase project, log in as admin, open Settings.
  To change the very first (pre-login, never-cached) browser-tab icon and boot logo too, also replace `frontend/public/logo*.png`.

## Known limits

- One organisation per deployment (no multi-tenant switching). A multi-tenant version would need an `org_id` on every table.
- The generated certificate / tester-ID prefix applies to **new** ids only; existing ones keep their prefix.
- The walkthrough video and the written guide still show the old HPAI look.
- The default **logo** is the Proctora eye (`frontend/public/logo.png` 512 px and `logo-192.png`, cropped from the full logo with the wordmark in `docs/assets/proctora-logo.png`). An organisation can upload its own in Settings; replace those PNGs to change the pre-login icon too.
