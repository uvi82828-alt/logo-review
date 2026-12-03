'use client';

import { useEffect, useRef, useState } from 'react';
import { authorizeToolUse } from '@/lib/tool-credit-client';

type Rect = { x: number; y: number; width: number; height: number };
type OutputSize = 'original' | 'square' | 'wide' | 'portrait';

const ACCEPT = '.png,.jpg,.jpeg,.webp,.svg';

function loadImage(dataUrl: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('decode'));
    image.src = dataUrl;
  });
}

function detectVisibleBounds(image: HTMLImageElement): Rect {
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('canvas');
  context.drawImage(image, 0, 0);
  const { data, width, height } = context.getImageData(0, 0, canvas.width, canvas.height);
  const corners = [[0, 0], [width - 1, 0], [0, height - 1], [width - 1, height - 1]];
  const background = corners.reduce((sum, [x, y]) => {
    const i = (y * width + x) * 4;
    return [sum[0] + data[i], sum[1] + data[i + 1], sum[2] + data[i + 2]];
  }, [0, 0, 0]).map(value => value / 4);
  let minX = width, minY = height, maxX = -1, maxY = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      const alpha = data[i + 3];
      const colorDistance = Math.sqrt((data[i] - background[0]) ** 2 + (data[i + 1] - background[1]) ** 2 + (data[i + 2] - background[2]) ** 2);
      if (alpha > 12 && (alpha < 245 || colorDistance > 24)) {
        minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
      }
    }
  }
  if (maxX < minX || maxY < minY) return { x: 0, y: 0, width, height };
  return { x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

function getCanvasSize(rect: Rect, outputSize: OutputSize) {
  if (outputSize === 'square') { const size = Math.max(rect.width, rect.height); return { width: size, height: size }; }
  if (outputSize === 'wide') return { width: Math.max(rect.width, rect.height * 2), height: rect.height };
  if (outputSize === 'portrait') return { width: rect.width, height: Math.max(rect.height, rect.width * 1.25) };
  return { width: rect.width, height: rect.height };
}

function createTrimmedCanvas(image: HTMLImageElement, rect: Rect, padding: number, outputSize: OutputSize) {
  const padX = rect.width * padding / 100;
  const padY = rect.height * padding / 100;
  const content = { x: rect.x - padX, y: rect.y - padY, width: rect.width + padX * 2, height: rect.height + padY * 2 };
  const size = getCanvasSize(content, outputSize);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(size.width));
  canvas.height = Math.max(1, Math.round(size.height));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('canvas');
  context.clearRect(0, 0, canvas.width, canvas.height);
  const scale = Math.min(canvas.width / content.width, canvas.height / content.height);
  const drawWidth = content.width * scale;
  const drawHeight = content.height * scale;
  context.drawImage(image, content.x, content.y, content.width, content.height, (canvas.width - drawWidth) / 2, (canvas.height - drawHeight) / 2, drawWidth, drawHeight);
  return canvas;
}

function downloadBlob(blob: Blob, name: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export function LogoTrimTool() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [source, setSource] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [rect, setRect] = useState<Rect | null>(null);
  const [padding, setPadding] = useState(8);
  const [outputSize, setOutputSize] = useState<OutputSize>('original');
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [usageAuthorized, setUsageAuthorized] = useState(false);

  useEffect(() => {
    if (!source || !rect) return;
    try { setPreview(createTrimmedCanvas(source, rect, padding, outputSize).toDataURL('image/png')); }
    catch { setError('The browser could not render this trim preview.'); }
  }, [source, rect, padding, outputSize]);

  async function handleFile(file?: File) {
    if (!file) return;
    setError(''); setBusy(true);
    try {
      const extension = file.name.toLowerCase().split('.').pop() || '';
      if (!['png', 'jpg', 'jpeg', 'webp', 'svg'].includes(extension)) throw new Error('type');
      if (file.size > 10 * 1024 * 1024) throw new Error('size');
      const dataUrl = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(new Error('read')); reader.readAsDataURL(file); });
      const image = await loadImage(dataUrl);
      if (!image.naturalWidth || !image.naturalHeight) throw new Error('decode');
    setSource(image); setSourceUrl(dataUrl); setFileName(file.name); setRect(detectVisibleBounds(image)); setUsageAuthorized(false);
    } catch (caught) {
      console.error('Logo trim upload failed:', caught);
      setError('Choose a readable PNG, JPG, WebP, or SVG file up to 10 MB.');
    } finally { setBusy(false); }
  }

  function reset() { setSource(null); setSourceUrl(''); setFileName(''); setRect(null); setPreview(''); setError(''); setUsageAuthorized(false); if (inputRef.current) inputRef.current.value = ''; }

  async function exportFile(format: 'png' | 'svg') {
    if (!source || !rect || busy) return;
    if (!usageAuthorized) {
      const result = await authorizeToolUse('logo-trim');
      if (!result.allowed) {
        if (result.status === 401) { window.location.assign(`/login?callbackUrl=${encodeURIComponent(window.location.pathname)}`); return; }
        setError(result.status === 402 ? 'Free users need 4 credits for each logo trim export. Members can use this tool without a credit charge.' : result.error);
        return;
      }
      setUsageAuthorized(true);
    }
    setBusy(true);
    try {
      const canvas = createTrimmedCanvas(source, rect, padding, outputSize);
      const base = fileName.replace(/\\.[^.]+$/, '') || 'trimmed-logo';
      if (format === 'png') canvas.toBlob(blob => { if (blob) downloadBlob(blob, `${base}-trimmed.png`); }, 'image/png');
      else {
        const data = canvas.toDataURL('image/png');
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}" viewBox="0 0 ${canvas.width} ${canvas.height}"><image href="${data}" width="${canvas.width}" height="${canvas.height}" preserveAspectRatio="xMidYMid meet"/></svg>`;
        downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), `${base}-trimmed.svg`);
      }
    } finally { setBusy(false); }
  }

  return <section className="relative overflow-hidden rounded-[2rem] border border-slate-700 bg-[#101827] p-4 text-white shadow-[0_24px_80px_rgba(15,23,42,.18)] sm:p-7" aria-label="Logo trim and normalize tool">
    <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
    <div className="relative grid gap-7 lg:grid-cols-[.9fr_1.1fr]">
      <div className="rounded-[1.5rem] border border-white/10 bg-white/[.04] p-5 sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-300">01 / Trim the canvas</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">Remove empty logo padding</h2><p className="mt-2 max-w-md text-sm leading-6 text-slate-300">Detect visible pixels locally, keep the logo proportional, and create a cleaner handoff asset.</p></div><span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">Local only</span></div>
        <label htmlFor="logo-trim-file" className="group relative flex min-h-64 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-500 bg-slate-950/40 p-8 text-center transition hover:border-emerald-300 hover:bg-emerald-300/[.06]">{source ? <><div className="absolute inset-0 opacity-70" style={{ backgroundImage: 'linear-gradient(45deg,#182235 25%,transparent 25%),linear-gradient(-45deg,#182235 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#182235 75%),linear-gradient(-45deg,transparent 75%,#182235 75%)', backgroundSize: '24px 24px', backgroundPosition: '0 0,0 12px,12px -12px,-12px 0' }} /><img src={sourceUrl} alt={`${fileName} uploaded logo preview`} className="relative z-10 max-h-52 max-w-full object-contain" /><span className="absolute inset-x-4 bottom-4 z-20 truncate rounded-lg border border-white/15 bg-slate-950/80 px-3 py-2 text-sm font-semibold backdrop-blur">{fileName} · Click to replace</span></> : <><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-300 text-xl font-black text-slate-950">✦</span><span className="text-base font-semibold">Choose a logo file</span><span className="mt-2 text-sm text-slate-400">PNG, JPG, WebP, or SVG · up to 10 MB</span></>}</label>
        <input ref={inputRef} id="logo-trim-file" type="file" accept={ACCEPT} className="sr-only" onChange={e => { void handleFile(e.target.files?.[0]); e.currentTarget.value = ''; }} />
        {error && <p role="alert" className="mt-3 rounded-xl border border-red-300/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-100">{error}</p>}
        <div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium text-slate-200">Padding <span className="float-right font-mono text-xs text-emerald-300">{padding}%</span><input aria-label="Trim padding" type="range" min="0" max="40" value={padding} onChange={e => setPadding(+e.target.value)} className="mt-3 w-full accent-emerald-300" /></label><label className="text-sm font-medium text-slate-200">Canvas<select aria-label="Output canvas" value={outputSize} onChange={e => setOutputSize(e.target.value as OutputSize)} className="mt-2 min-h-11 w-full rounded-xl border border-slate-600 bg-slate-900 px-3 text-white"><option value="original">Trimmed bounds</option><option value="square">Square canvas</option><option value="wide">Wide canvas</option><option value="portrait">Portrait canvas</option></select></label></div>
        <div className="mt-6 flex flex-wrap gap-3"><button type="button" disabled={!source || busy} onClick={() => exportFile('png')} className="min-h-11 rounded-xl bg-emerald-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-200 disabled:cursor-not-allowed disabled:opacity-40">Download PNG <span className="ml-1 text-xs font-semibold text-slate-700">(4 Credits)</span></button><button type="button" disabled={!source || busy} onClick={() => exportFile('svg')} className="min-h-11 rounded-xl border border-emerald-300/40 px-5 py-3 text-sm font-bold text-emerald-100 transition hover:bg-emerald-300/10 disabled:cursor-not-allowed disabled:opacity-40">Download SVG <span className="ml-1 text-xs font-semibold text-emerald-200">(4 Credits)</span></button><button type="button" disabled={!source} onClick={reset} className="min-h-11 rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40">Start over</button></div>
      </div>
      <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5 sm:p-7"><div className="flex items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-300">02 / Compare the result</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">Before and after</h2></div><span className="text-xs text-slate-500">Live preview</span></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-slate-700 bg-slate-900 p-4"><p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Original</p><div className="flex min-h-64 items-center justify-center rounded-xl bg-[linear-gradient(45deg,#182235_25%,transparent_25%),linear-gradient(-45deg,#182235_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#182235_75%),linear-gradient(-45deg,transparent_75%,#182235_75%)] bg-[length:24px_24px] bg-[position:0_0,0_12px,12px_-12px,-12px_0px] bg-slate-900"><img src={sourceUrl || '/favicon.ico'} alt="Original logo" className="max-h-56 max-w-full object-contain" /></div></div><div className="rounded-2xl border border-emerald-300/30 bg-emerald-300/[.04] p-4"><p className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-300">Trimmed</p><div className="flex min-h-64 items-center justify-center rounded-xl bg-[linear-gradient(45deg,#182235_25%,transparent_25%),linear-gradient(-45deg,transparent_75%,#182235_75%)] bg-[length:24px_24px] bg-slate-900"><img src={preview || sourceUrl || '/favicon.ico'} alt="Trimmed logo preview" className="max-h-56 max-w-full object-contain" /></div></div></div>{rect && <p className="mt-5 text-sm leading-6 text-slate-400">Detected visible bounds: <span className="font-mono text-emerald-200">{Math.round(rect.width)}×{Math.round(rect.height)}</span> inside a <span className="font-mono text-emerald-200">{source?.naturalWidth}×{source?.naturalHeight}</span> source canvas.</p>}</div>
    </div>
  </section>;
}
