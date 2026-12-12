import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../../api.js';
import { useBranding } from '../../components/BrandingContext.jsx';
import { Badge, Button, Card, ConfirmDialog, Field, ProgressBar, useToast } from '../../components/ui.jsx';
import { contrast } from '../../theme/color.js';
import { DEFAULT_THEME, HPAI_THEME, NEUTRAL_THEME, derivePalette, isHex } from '../../theme/derive.js';
import { normaliseLogo } from '../../theme/logoImage.js';
import './settings.css';

const TEXT_FIELDS = [
  { key: 'app_name', label: 'App name', hint: 'Shown in the header, login page and test screen', max: 40 },
  { key: 'short_name', label: 'Short name', hint: 'Used in file names and links, e.g. ACME', max: 12 },
  { key: 'org_name', label: 'Organisation name', hint: 'Shown in the footer and on certificates', max: 60 },
  { key: 'cert_title', label: 'Certificate / report title', hint: 'e.g. “ACME Skills Assessment”', max: 60 },
];
const COLOR_FIELDS = [
  { key: 'primary', label: 'Primary', hint: 'Header, headings and dark panels' },
  { key: 'secondary', label: 'Secondary', hint: 'Buttons, links and highlights' },
  { key: 'accent', label: 'Accent', hint: 'Success, progress and call-to-action' },
];
const PRESETS = [
  { name: 'Default', theme: DEFAULT_THEME },
  { name: 'HPAI', theme: HPAI_THEME },
  { name: 'Neutral', theme: NEUTRAL_THEME },
  { name: 'Indigo', theme: { primary: '#1e1b4b', secondary: '#4f46e5', accent: '#22d3ee' } },
  { name: 'Crimson', theme: { primary: '#4a0d1b', secondary: '#c2264b', accent: '#f59e0b' } },
  { name: 'Forest', theme: { primary: '#0f3d2e', secondary: '#1b7f5c', accent: '#f97316' } },
  { name: 'Slate', theme: { primary: '#1f2937', secondary: '#475569', accent: '#0bd37a' } },
];

const pickFields = (b) => Object.fromEntries(TEXT_FIELDS.map((f) => [f.key, b[f.key] || '']));
const sameTheme = (a, b) => a.primary === b.primary && a.secondary === b.secondary && a.accent === b.accent;

function ColorRow({ field, value, onChange }) {
  const valid = isHex(value);
  const ratio = valid ? contrast(value, '#ffffff') : null;
  return (
    <div className="st-color">
      <div className="st-color-label"><strong>{field.label}</strong><span className="muted small">{field.hint}</span></div>
      <input type="color" aria-label={`${field.label} colour picker`} value={valid ? value : '#000000'} onChange={(e) => onChange(e.target.value.toLowerCase())} />
      <input className={`input st-hex ${valid ? '' : 'invalid'}`} aria-label={`${field.label} colour code`} value={value} maxLength={7} spellCheck={false}
        onChange={(e) => { let v = e.target.value.trim(); if (v && !v.startsWith('#')) v = `#${v}`; onChange(v.toLowerCase()); }} />
      <span className="st-ratio small muted" title="Contrast ratio against white text">{valid ? `${ratio.toFixed(1)}:1 on white` : 'Use #rrggbb'}</span>
    </div>
  );
}

/** Mini app rendered with the DRAFT colours only (CSS variables are overridden on this one element). */
function Preview({ palette, form, logoSrc }) {
  return (
    <div className="theme-scope st-preview" style={palette.vars} aria-label="Live preview">
      <div className="st-pv-top">
        <div className="st-pv-brand"><img src={logoSrc} alt="" width="34" height="34" /><strong>{form.app_name || 'App name'}</strong></div>
        <div className="st-pv-nav"><span className="active">Dashboard</span><span>Sessions</span><span>Candidates</span></div>
      </div>
      <div className="st-pv-body">
        <div className="st-pv-row">
          <Button size="sm" type="button" tabIndex={-1}>Primary action</Button>
          <Button size="sm" variant="success" type="button" tabIndex={-1}>Submit</Button>
          <Button size="sm" variant="ghost" type="button" tabIndex={-1}>Secondary</Button>
          <Badge tone="blue">Info</Badge><Badge tone="green">Passed</Badge><Badge tone="amber">Pending</Badge><Badge tone="red">Failed</Badge>
        </div>
        <div className="st-pv-cards">
          <div className="stat stat-blue"><span className="stat-label">Candidates</span><span className="stat-value">48</span></div>
          <div className="stat stat-green"><span className="stat-label">Average score</span><span className="stat-value">76%</span></div>
        </div>
        <ProgressBar value={72} />
        <div className="st-pv-cert"><small>{form.org_name || 'Organisation'}</small><strong>{form.cert_title || 'Certificate title'}</strong></div>
      </div>
    </div>
  );
}

export default function Settings() {
  const toast = useToast();
  const brand = useBranding();
  const fileRef = useRef(null);
  const savedTheme = useMemo(() => brand.theme || { ...DEFAULT_THEME }, [brand.theme]);
  const [form, setForm] = useState(() => pickFields(brand));
  const [theme, setTheme] = useState(() => ({ ...savedTheme }));
  const [logo, setLogo] = useState({ mode: 'keep', dataUrl: null, theme: null, info: '' }); // keep | new | removed
  const [busy, setBusy] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [err, setErr] = useState('');

  // when the saved branding arrives / changes (first load, after save, after reset) resync the draft
  useEffect(() => { setForm(pickFields(brand)); setTheme({ ...savedTheme }); setLogo({ mode: 'keep', dataUrl: null, theme: null, info: '' }); }, [brand.app_name, brand.short_name, brand.org_name, brand.cert_title, brand.logo_url, savedTheme]); // eslint-disable-line react-hooks/exhaustive-deps

  const themeOk = isHex(theme.primary) && isHex(theme.secondary) && isHex(theme.accent);
  const draft = useMemo(() => derivePalette(themeOk ? theme : DEFAULT_THEME), [theme, themeOk]);
  const logoSrc = logo.mode === 'new' ? logo.dataUrl : logo.mode === 'removed' ? '/logo-192.png' : brand.logoSmall;
  const textDirty = TEXT_FIELDS.some((f) => (form[f.key] || '').trim() !== (brand[f.key] || ''));
  const themeDirty = !sameTheme(theme, savedTheme);
  const logoDirty = logo.mode !== 'keep';
  const dirty = textDirty || themeDirty || logoDirty;
  const textErr = TEXT_FIELDS.find((f) => { const n = (form[f.key] || '').trim().length; return n < 2 || n > f.max; });

  const onFile = async (e) => {
    const file = e.target.files?.[0]; e.target.value = '';
    if (!file) return;
    setErr(''); setBusy('logo');
    try {
      const out = await normaliseLogo(file);
      setLogo({ mode: 'new', dataUrl: out.dataUrl, theme: out.theme, info: `${out.width}×${out.height}px · ${Math.round(out.bytes / 1024)} KB` });
      setTheme(out.theme);
      toast('Logo added. Colours were suggested from it — adjust them below if you like, then Save.', 'success');
    } catch (e2) { setErr(e2.message); } finally { setBusy(''); }
  };

  const suggest = async () => {
    setErr('');
    if (logo.mode === 'new' && logo.theme) { setTheme(logo.theme); toast('Colours suggested from your logo', 'success'); return; }
    setBusy('suggest');
    try {
      const res = await fetch(logo.mode === 'removed' ? '/logo.png' : brand.logoLarge);
      const blob = await res.blob();
      const out = await normaliseLogo(new File([blob], 'logo.png', { type: 'image/png' }));
      setTheme(out.theme); toast('Colours suggested from your logo', 'success');
    } catch { setErr('Could not read the current logo to suggest colours. Upload it again.'); } finally { setBusy(''); }
  };

  const save = async () => {
    setErr('');
    if (textErr) { setErr(`${textErr.label} must be 2-${textErr.max} characters.`); return; }
    if (!themeOk) { setErr('Every colour must be a code like #1f6688.'); return; }
    const body = {};
    for (const f of TEXT_FIELDS) if ((form[f.key] || '').trim() !== (brand[f.key] || '')) body[f.key] = form[f.key].trim();
    if (themeDirty) body.theme = sameTheme(theme, DEFAULT_THEME) ? null : theme;
    if (logo.mode === 'new') body.logo = logo.dataUrl; else if (logo.mode === 'removed') body.logo = null;
    setBusy('save');
    try { brand.setBranding(await api.admin.updateBranding(body)); toast('Branding saved. Everyone will see it on their next page load.', 'success'); }
    catch (e2) { setErr(e2.message); } finally { setBusy(''); }
  };

  const reset = async () => {
    setBusy('reset');
    try { brand.setBranding(await api.admin.resetBranding()); toast('Branding reset to the defaults', 'success'); setConfirmReset(false); }
    catch (e2) { setErr(e2.message); setConfirmReset(false); } finally { setBusy(''); }
  };

  return (
    <>
      <div className="page-head">
        <div><h1>Settings</h1><p>Make the platform your own: name, logo and colours. The layout and features stay the same.</p></div>
        <div className="row">
          {dirty && <Badge tone="amber">Unsaved changes</Badge>}
          <Button variant="ghost" disabled={!dirty || !!busy} onClick={() => { setForm(pickFields(brand)); setTheme({ ...savedTheme }); setLogo({ mode: 'keep', dataUrl: null, theme: null, info: '' }); setErr(''); }}>Discard</Button>
          <Button loading={busy === 'save'} disabled={!dirty || !!busy} onClick={save}>Save changes</Button>
        </div>
      </div>
      {err && <div className="alert alert-error" role="alert">{err}</div>}

      <div className="st-grid">
        <div className="stack">
          <Card title="Identity" subtitle="Names used across the app, reports and certificates">
            <div className="st-fields">
              {TEXT_FIELDS.map((f) => (
                <Field key={f.key} label={f.label} hint={f.hint}>
                  <input className="input" value={form[f.key]} maxLength={f.max} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                </Field>
              ))}
            </div>
          </Card>

          <Card title="Logo" subtitle="PNG, JPG or WebP. It is resized to fit (max 512 px) and kept in your database.">
            <div className="st-logo">
              <div className="st-logo-box"><img src={logoSrc} alt="Current logo" /></div>
              <div className="stack st-logo-actions">
                <div className="row">
                  <Button type="button" loading={busy === 'logo'} disabled={!!busy} onClick={() => fileRef.current?.click()}>{logo.mode === 'new' || brand.logo_url ? 'Replace logo' : 'Upload logo'}</Button>
                  <Button type="button" variant="ghost" disabled={!!busy || (logo.mode === 'removed') || (logo.mode === 'keep' && !brand.logo_url)} onClick={() => setLogo({ mode: 'removed', dataUrl: null, theme: null, info: '' })}>Remove logo</Button>
                  <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={onFile} aria-label="Choose logo file" />
                </div>
                <p className="muted small">
                  {logo.mode === 'new' ? `New logo ready (${logo.info}). It is saved when you click Save changes.`
                    : logo.mode === 'removed' ? 'The logo will be removed and the default one shown when you Save.'
                      : brand.logo_url ? 'Your logo is in use.' : 'Using the default logo. Square or wide images with a transparent background look best.'}
                </p>
              </div>
            </div>
          </Card>

          <Card title="Colour theme" subtitle="Pick three colours; every shade in the app is derived from them and kept readable.">
            <div className="stack">
              <div className="st-presets" role="group" aria-label="Preset themes">
                {PRESETS.map((p) => (
                  <button key={p.name} type="button" className={`st-preset ${sameTheme(theme, p.theme) ? 'on' : ''}`} onClick={() => setTheme({ ...p.theme })}>
                    <span style={{ background: p.theme.primary }} /><span style={{ background: p.theme.secondary }} /><span style={{ background: p.theme.accent }} />{p.name}
                  </button>
                ))}
              </div>
              {COLOR_FIELDS.map((f) => <ColorRow key={f.key} field={f} value={theme[f.key]} onChange={(v) => setTheme({ ...theme, [f.key]: v })} />)}
              <div className="row">
                <Button type="button" variant="ghost" loading={busy === 'suggest'} disabled={!!busy} onClick={suggest}>✨ Suggest colours from logo</Button>
                <Button type="button" variant="ghost" disabled={!!busy || sameTheme(theme, DEFAULT_THEME)} onClick={() => setTheme({ ...DEFAULT_THEME })}>Use default colours</Button>
              </div>
              {draft.notes.map((n) => <div key={n} className="alert alert-info st-note">{n}</div>)}
            </div>
          </Card>

          <Card title="Reset" subtitle="Remove the custom name, logo and colours and go back to the built-in look.">
            <Button variant="danger" type="button" disabled={!!busy || !brand.customised} onClick={() => setConfirmReset(true)}>Reset branding to defaults</Button>
            {!brand.customised && <p className="muted small st-mt">Nothing is customised yet.</p>}
          </Card>
        </div>

        <div className="st-side">
          <Card title="Live preview" subtitle="Updates as you edit. Nothing changes for others until you Save.">
            <Preview palette={draft} form={form} logoSrc={logoSrc} />
          </Card>
        </div>
      </div>

      <ConfirmDialog open={confirmReset} title="Reset branding?" danger confirmLabel="Reset" message="The custom name, logo and colours will be removed for everyone and the original look restored."
        onConfirm={reset} onCancel={() => setConfirmReset(false)} />
    </>
  );
}
