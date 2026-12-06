import { themeFromPixels } from './logoColors.js';

export const LOGO_MAX_INPUT_BYTES = 5 * 1024 * 1024;
export const LOGO_OUT_MAX_BYTES = 300 * 1024; // must match the server (backend/src/branding.js)
const ACCEPT = ['image/png', 'image/jpeg', 'image/webp'];

const loadBitmap = async (file) => {
  if (typeof createImageBitmap === 'function') return createImageBitmap(file);
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')); };
    img.src = url;
  });
};
const toBlob = (canvas) => new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
const blobToDataUrl = (blob) => new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(blob); });

/**
 * Validates and normalises an uploaded logo: PNG/JPG/WebP in (SVG is refused: it can carry scripts), a PNG of at most
 * 512 px out (transparency kept). Returns { dataUrl, width, height, bytes, theme } where `theme` is a colour suggestion.
 */
export async function normaliseLogo(file) {
  if (!file) throw new Error('Choose an image first.');
  if (file.type === 'image/svg+xml' || /\.svg$/i.test(file.name)) throw new Error('SVG logos are not accepted (they can contain scripts). Please upload a PNG, JPG or WebP image.');
  if (!ACCEPT.includes(file.type)) throw new Error('Please upload a PNG, JPG or WebP image.');
  if (file.size > LOGO_MAX_INPUT_BYTES) throw new Error('That image is larger than 5 MB. Please choose a smaller one.');
  let bmp;
  try { bmp = await loadBitmap(file); } catch { throw new Error('That file could not be read as an image.'); }
  const sw = bmp.width; const sh = bmp.height;
  if (sw < 32 || sh < 32) throw new Error('The logo is too small. Use an image of at least 64 x 64 pixels.');

  let limit = 512; let blob = null; let canvas; let w; let h;
  for (; limit >= 128; limit = Math.round(limit * 0.75)) {
    const scale = Math.min(1, limit / Math.max(sw, sh));
    w = Math.max(1, Math.round(sw * scale)); h = Math.max(1, Math.round(sh * scale));
    canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bmp, 0, 0, w, h);
    blob = await toBlob(canvas);
    if (blob && blob.size <= LOGO_OUT_MAX_BYTES) break;
  }
  if (!blob || blob.size > LOGO_OUT_MAX_BYTES) throw new Error('The logo is too detailed to compress under 300 KB. Try a simpler image.');
  if (bmp.close) bmp.close();

  // colour suggestion from a small copy (fast, and identical for the same logo)
  const sample = document.createElement('canvas'); const sc = Math.min(1, 96 / Math.max(w, h));
  sample.width = Math.max(1, Math.round(w * sc)); sample.height = Math.max(1, Math.round(h * sc));
  const sctx = sample.getContext('2d', { willReadFrequently: true }); sctx.drawImage(canvas, 0, 0, sample.width, sample.height);
  const theme = themeFromPixels(sctx.getImageData(0, 0, sample.width, sample.height).data);
  return { dataUrl: await blobToDataUrl(blob), width: w, height: h, bytes: blob.size, theme };
}
