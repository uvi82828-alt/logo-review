'use client';

import { useMemo, useRef, useState } from 'react';
import JSZip from 'jszip';
import { authorizeToolUse } from '@/lib/tool-credit-client';

type Icon = { size: number; blob: Blob; url: string };
const SIZES = [16, 32, 48];
const faqs = [
  ['What files can I use with this favicon generator?', 'Upload PNG, JPG, WebP, or SVG files. Processing happens locally in your browser, so your logo is not sent to a server.'],
  ['Does this create a real multi-size ICO file?', 'Yes. The ZIP includes a real ICO container with 16px, 32px, and 48px PNG-backed images.'],
  ['Will my logo be stretched?', 'No. The generator preserves the source aspect ratio and fits your logo inside the icon canvas.'],
  ['Can I keep a transparent background?', 'Yes. Choose Transparent background to preserve alpha, or select a background color for a solid icon.'],
  ['What is the Apple Touch Icon size?', 'The Apple Touch Icon is exported at 180×180 pixels, ready for iOS home-screen bookmarks.'],
  ['What Android icon does this create?', 'The Android download is a 192×192 PNG suitable for a standard web app manifest icon.'],
  ['Can I use the generated files on my website?', 'Yes. Download the ZIP and copy the HTML link and manifest snippets into your site.'],
];

function canvasBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(new Error('Could not export image')), 'image/png'));
}
function drawIcon(source: HTMLImageElement, size: number, bg: string, scale: number, x: number, y: number) {
  const canvas = document.createElement('canvas'); canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  if (bg !== 'transparent') { ctx.fillStyle = bg; ctx.fillRect(0, 0, size, size); }
  const fit = Math.min(size / source.naturalWidth, size / source.naturalHeight) * scale;
  const w = source.naturalWidth * fit, h = source.naturalHeight * fit;
  ctx.drawImage(source, (size - w) / 2 + x * size / 100, (size - h) / 2 + y * size / 100, w, h);
  return canvas;
}
async function blobBytes(blob: Blob) { return new Uint8Array(await blob.arrayBuffer()); }
function u16(n: number) { return [n & 255, (n >> 8) & 255]; }
function u32(n: number) { return [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255]; }
async function makeIco(icons: Icon[]) {
  const bodies = await Promise.all(icons.map(i => blobBytes(i.blob)));
  const header = [0, 0, 1, 0, ...u16(bodies.length)]; let offset = 6 + bodies.length * 16;
  const entries: number[] = [];
  bodies.forEach((body, i) => {
    const size = icons[i].size === 256 ? 0 : icons[i].size;
    // ICO directory entries are exactly 16 bytes. Width/height are one byte;
    // planes, bit count, size, and offset use little-endian integer fields.
    entries.push(size, size, 0, 0, ...u16(1), ...u16(32), ...u32(body.length), ...u32(offset));
    offset += body.length;
  });
  return new Blob([new Uint8Array([...header, ...entries, ...bodies.flatMap(body => Array.from(body))])], { type: 'image/x-icon' });
}
async function makeZip(files: { name: string; blob: Blob }[]) {
  const zip = new JSZip();
  for (const file of files) zip.file(file.name, await file.blob.arrayBuffer(), { binary: true, compression: 'STORE' });
  return zip.generateAsync({ type: 'blob', mimeType: 'application/zip', compression: 'STORE' });
}
function download(blob: Blob, name: string) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }

export function FaviconGenerator() {
  const input = useRef<HTMLInputElement>(null);
  const [source, setSource] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState(''); const [error, setError] = useState('');
  const [bg, setBg] = useState('transparent'); const [color, setColor] = useState('#F59E0B');
  const [scale, setScale] = useState(0.82); const [x, setX] = useState(0); const [y, setY] = useState(0);
  const [icons, setIcons] = useState<Icon[]>([]); const [busy, setBusy] = useState(false); const [downloadBusy, setDownloadBusy] = useState(false); const [usageAuthorized, setUsageAuthorized] = useState(false);
  const preview = useMemo(() => source ? drawIcon(source, 128, bg === 'transparent' ? 'transparent' : color, scale, x, y).toDataURL() : '', [source, bg, color, scale, x, y]);

  async function handleFile(file?: File) {
    setError(''); setIcons([]); setUsageAuthorized(false); if (!file) return;
    const extension = file.name.split('.').pop()?.toLowerCase() || '';
    const allowedExtensions = ['png', 'jpg', 'jpeg', 'webp', 'svg'];
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
    // Mobile file pickers can report a valid image as application/octet-stream
    // or leave the MIME type empty. Trust the extension as a fallback, then
    // let the browser decode the actual bytes before accepting the file.
    if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(extension)) { setError('Please choose a PNG, JPG, WebP, or SVG image.'); return; }
    if (file.size > 10 * 1024 * 1024) { setError('Images must be 10 MB or smaller.'); return; }
    const reader = new FileReader();
    reader.onload = () => { const img = new Image(); img.onload = () => { if (!img.naturalWidth || !img.naturalHeight) setError('This image could not be decoded.'); else { setSource(img); setFileName(file.name); } }; img.onerror = () => setError('This image could not be decoded.'); img.src = String(reader.result); };
    reader.onerror = () => setError('This image could not be read.'); reader.readAsDataURL(file);
  }
  async function authorizeUse() {
    if (usageAuthorized) return true;
    const result = await authorizeToolUse('favicon-generator');
    if (result.allowed) { setUsageAuthorized(true); return true; }
    if (result.status === 401) { window.location.assign(`/login?callbackUrl=${encodeURIComponent(window.location.pathname)}`); return false; }
    setError(result.status === 402 ? 'Free users need 4 credits for each favicon generation. Members can use this tool without a credit charge.' : result.error);
    return false;
  }
  async function generate() {
    if (!source || busy) return;
    if (!(await authorizeUse())) return;
    setBusy(true);
    try { const next = await Promise.all(SIZES.map(async size => { const blob = await canvasBlob(drawIcon(source, size, bg === 'transparent' ? 'transparent' : color, scale, x, y)); return { size, blob, url: URL.createObjectURL(blob) }; })); setIcons(next); }
    catch { setError('The browser could not export these images. Try another source file.'); } finally { setBusy(false); }
  }
  async function downloadAll() {
    if (!source || downloadBusy) return;
    if (!(await authorizeUse())) return;
    setDownloadBusy(true); setError('');
    try {
      const all = icons.length ? icons : await (async () => { const n = await Promise.all(SIZES.map(async size => ({ size, blob: await canvasBlob(drawIcon(source, size, bg === 'transparent' ? 'transparent' : color, scale, x, y)), url: '' }))); setIcons(n); return n; })();
      const apple = await canvasBlob(drawIcon(source, 180, bg === 'transparent' ? 'transparent' : color, scale, x, y)); const android = await canvasBlob(drawIcon(source, 192, bg === 'transparent' ? 'transparent' : color, scale, x, y)); const android512 = await canvasBlob(drawIcon(source, 512, bg === 'transparent' ? 'transparent' : color, scale, x, y)); const ico = await makeIco(all);
      const html = new Blob([`<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">`], { type: 'text/html' });
      const manifest = new Blob([`{\n  "icons": [\n    { "src": "/android-icon-192.png", "sizes": "192x192", "type": "image/png" },\n    { "src": "/android-icon-512.png", "sizes": "512x512", "type": "image/png" }\n  ]\n}`], { type: 'application/manifest+json' });
      download(await makeZip([{ name: 'favicon.ico', blob: ico }, { name: 'favicon-16x16.png', blob: all[0].blob }, { name: 'favicon-32x32.png', blob: all[1].blob }, { name: 'favicon-48x48.png', blob: all[2].blob }, { name: 'apple-touch-icon.png', blob: apple }, { name: 'android-icon-192.png', blob: android }, { name: 'android-icon-512.png', blob: android512 }, { name: 'favicon-snippets.html', blob: html }, { name: 'site.webmanifest', blob: manifest }]), 'favicon-assets.zip');
    } catch (caught) {
      console.error('Favicon ZIP download failed:', caught);
      setError('The ZIP could not be prepared. Please try again.');
    } finally {
      setDownloadBusy(false);
    }
  }
  const htmlCode = `<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">`;
  const manifestCode = `{ "icons": [{ "src": "/android-icon-192.png", "sizes": "192x192", "type": "image/png" }, { "src": "/android-icon-512.png", "sizes": "512x512", "type": "image/png" }] }`;

  return <section className="relative overflow-hidden rounded-[2rem] border border-slate-700 bg-[#101827] p-4 text-white shadow-[0_24px_80px_rgba(15,23,42,.18)] sm:p-7" aria-label="Favicon generator tool">
    <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
    <div className="relative grid gap-7 lg:grid-cols-[1.05fr_.95fr]">
      <div className="rounded-[1.5rem] border border-white/10 bg-white/[.04] p-5 sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-amber-300">01 / Build your icon set</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">Start with your logo</h2><p className="mt-2 max-w-md text-sm leading-6 text-slate-300">Everything runs in this browser tab. Your source file stays local while you prepare the downloads.</p></div><span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">Local only</span></div>
        <label htmlFor="favicon-logo-file" className="group relative flex aspect-square w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-500 bg-slate-950/40 text-center transition hover:border-amber-300 hover:bg-amber-300/[.06] focus-within:outline-none focus-within:ring-2 focus-within:ring-amber-300">{source ? <><div className="absolute inset-0 opacity-70" style={{ backgroundImage: 'linear-gradient(45deg,#182235 25%,transparent 25%),linear-gradient(-45deg,#182235 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#182235 75%),linear-gradient(-45deg,transparent 75%,#182235 75%)', backgroundSize: '24px 24px', backgroundPosition: '0 0,0 12px,12px -12px,-12px 0' }} /><img src={source.src} alt={`${fileName} uploaded logo preview`} className="relative z-10 max-h-full max-w-full object-contain p-10 transition group-hover:scale-[1.02]" /><span className="absolute inset-x-4 bottom-4 z-20 truncate rounded-lg border border-white/15 bg-slate-950/80 px-3 py-2 text-sm font-semibold text-white backdrop-blur">{fileName} · Click to replace</span></> : <><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-300 text-xl font-black text-slate-950 transition group-hover:rotate-6">✦</span><span className="text-base font-semibold text-white">Choose a logo file</span><span className="mt-2 text-sm text-slate-400">PNG, JPG, WebP, or SVG · up to 10 MB</span></>}
        <input id="favicon-logo-file" ref={input} type="file" accept=".png,.jpg,.jpeg,.webp,.svg" className="sr-only" onChange={e => { void handleFile(e.target.files?.[0]); e.currentTarget.value = ''; }} />
        </label>
        {error && <p role="alert" className="mt-3 rounded-xl border border-red-300/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-100">{error}</p>}
        <div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium text-slate-200">Background<select value={bg} onChange={e => setBg(e.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-slate-600 bg-slate-900 px-3 text-white"><option value="transparent">Transparent</option><option value="solid">Solid color</option></select></label>{bg === 'solid' && <label className="text-sm font-medium text-slate-200">Color<input type="color" value={color} onChange={e => setColor(e.target.value)} className="mt-2 h-11 w-full rounded-xl border border-slate-600 bg-slate-900 p-1" /></label>}</div>
        <div className="mt-6 space-y-5"><label className="block text-sm font-medium text-slate-200">Logo scale <span className="float-right font-mono text-xs text-amber-300">{Math.round(scale * 100)}%</span><input aria-label="Logo scale" type="range" min="0.4" max="1" step="0.01" value={scale} onChange={e => setScale(+e.target.value)} className="mt-3 w-full accent-amber-300" /></label><div className="grid grid-cols-2 gap-4"><label className="text-sm font-medium text-slate-200">Horizontal position<input aria-label="Horizontal position" type="range" min="-20" max="20" value={x} onChange={e => setX(+e.target.value)} className="mt-3 w-full accent-amber-300" /></label><label className="text-sm font-medium text-slate-200">Vertical position<input aria-label="Vertical position" type="range" min="-20" max="20" value={y} onChange={e => setY(+e.target.value)} className="mt-3 w-full accent-amber-300" /></label></div></div>
        <button type="button" disabled={!source || busy} onClick={generate} className="mt-7 min-h-12 w-full rounded-xl bg-amber-300 px-5 py-3 font-bold text-slate-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40">{busy ? 'Generating…' : <>Generate favicon files <span className="ml-1 text-xs font-semibold text-slate-700">(4 Credits for free users · Members free)</span></>}</button>
      </div>
      <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5 sm:p-7"><div className="flex items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-amber-300">02 / See the result</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">Browser tab preview</h2></div><span className="text-xs text-slate-500">Live preview</span></div><div className="mt-6 overflow-hidden rounded-2xl border border-slate-700 bg-slate-900"><div className="flex items-center gap-2 border-b border-slate-700 bg-slate-800 px-4 py-3 text-xs text-slate-300"><img src={preview || '/favicon.ico'} alt="" className="h-4 w-4" /><span className="truncate">Your website · Favicon preview</span></div><div className="flex min-h-56 items-center justify-center bg-[linear-gradient(45deg,#182235_25%,transparent_25%),linear-gradient(-45deg,#182235_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#182235_75%),linear-gradient(-45deg,transparent_75%,#182235_75%)] bg-[length:24px_24px] bg-[position:0_0,0_12px,12px_-12px,-12px_0px] bg-slate-900"><img src={preview || '/favicon.ico'} alt="Generated favicon preview" className="h-32 w-32 object-contain" /></div></div><div className="mt-5 grid grid-cols-3 gap-3">{SIZES.map(size => <div key={size} className="rounded-xl border border-slate-700 bg-slate-900 p-3 text-center"><div className="mx-auto flex h-14 items-center justify-center"><img src={icons.find(i => i.size === size)?.url || preview || '/favicon.ico'} alt={`${size} by ${size} favicon`} className="max-h-12 max-w-12 object-contain" /></div><p className="mt-2 font-mono text-xs text-slate-400">{size}×{size}</p></div>)}</div><p className="mt-5 text-sm leading-6 text-slate-400">Use the preview to check whether your mark stays recognizable at tiny sizes before downloading the full package.</p></div>
    </div>
    {icons.length > 0 && <div className="relative mt-7 rounded-2xl border border-emerald-300/20 bg-emerald-300/[.06] p-5 sm:p-6"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-300">03 / Ready to ship</p><h2 className="mt-2 text-2xl font-semibold">Your icon set is ready</h2><p className="mt-2 text-sm text-slate-300">Includes a real multi-size ICO, Apple Touch Icon, Android PNG, HTML snippet, manifest, and ZIP bundle.</p></div><button type="button" disabled={downloadBusy} onClick={downloadAll} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-100 disabled:cursor-wait disabled:opacity-70">{downloadBusy && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-slate-400 border-t-slate-950" />}{downloadBusy ? 'Preparing ZIP…' : 'Download ZIP'}</button></div><div className="mt-5 grid gap-4 md:grid-cols-2"><label className="text-xs font-bold uppercase tracking-wider text-emerald-200">HTML code<textarea readOnly value={htmlCode} className="mt-2 h-24 w-full rounded-xl border border-white/10 bg-slate-950/70 p-3 font-mono text-xs font-normal normal-case text-slate-200" /></label><label className="text-xs font-bold uppercase tracking-wider text-emerald-200">Manifest code<textarea readOnly value={manifestCode} className="mt-2 h-24 w-full rounded-xl border border-white/10 bg-slate-950/70 p-3 font-mono text-xs font-normal normal-case text-slate-200" /></label></div></div>}
  </section>;
}

export function FaviconFaq() { return <div className="space-y-3">{faqs.map(([q, a]) => <details key={q} className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-[0_8px_24px_rgba(15,23,42,.04)]"><summary className="cursor-pointer font-semibold text-slate-950">{q}</summary><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{a}</p></details>)}</div>; }
export { faqs };