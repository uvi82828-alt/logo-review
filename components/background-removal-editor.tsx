'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Undo2 } from 'lucide-react';
import type { LogoImagePreprocessing } from '@/lib/logo-check/image-pipeline';
import { applyEditedBackgroundMask } from '@/lib/logo-check/mask-editing';
import type { BackgroundRemovalEditorSource } from '@/lib/logo-check/image-pipeline';
import { restoreEnclosedForeground, removeConnectedColorRegion, smartRemoveAlpha, type SmartRemoveSensitivity } from '@/lib/logo-check/pixels';

type EditorTool = 'restore' | 'remove' | 'remove-area';
type BrushSize = 'small' | 'medium' | 'large';
type PreviewBackground = 'checkerboard' | 'white' | 'gray' | 'black';

interface BackgroundRemovalEditorProps {
  result: LogoImagePreprocessing;
  source: BackgroundRemovalEditorSource;
  onApply: (result: LogoImagePreprocessing) => void;
  onCancel: () => void;
}

const BRUSH_RATIOS: Record<BrushSize, number> = { small: 0.015, medium: 0.03, large: 0.06 };
const MAX_UNDO = 15;

function backgroundClass(background: PreviewBackground): string {
  if (background === 'white') return 'bg-white';
  if (background === 'gray') return 'bg-[#808080]';
  if (background === 'black') return 'bg-black';
  return 'bg-[linear-gradient(45deg,#e7e7e7_25%,transparent_25%),linear-gradient(-45deg,#e7e7e7_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e7e7e7_75%),linear-gradient(-45deg,transparent_75%,#e7e7e7_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0]';
}

export function BackgroundRemovalEditor({ result, source, onApply, onCancel }: BackgroundRemovalEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const initialMask = restoreEnclosedForeground(source.originalPixels, source.autoMask, source.width, source.height);
  const maskRef = useRef<Uint8ClampedArray<ArrayBufferLike>>(initialMask);
  const drawingRef = useRef(false);
  const undoRef = useRef<Uint8ClampedArray[]>([]);
  const [editedMask, setEditedMask] = useState<Uint8ClampedArray<ArrayBufferLike>>(() => new Uint8ClampedArray(initialMask));
  const [undoStack, setUndoStack] = useState<Uint8ClampedArray[]>([]);
  const [tool, setTool] = useState<EditorTool>('restore');
  const [brushSize, setBrushSize] = useState<BrushSize>('medium');
  const [sensitivity, setSensitivity] = useState<SmartRemoveSensitivity>('medium');
  const [previewBackground, setPreviewBackground] = useState<PreviewBackground>('checkerboard');
  const [zoom, setZoom] = useState(100);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const pixels = new Uint8ClampedArray(source.originalPixels);
    for (let pixel = 0; pixel < maskRef.current.length; pixel += 1) pixels[pixel * 4 + 3] = maskRef.current[pixel];
    context.putImageData(new ImageData(pixels, source.width, source.height), 0, 0);
  }, [source]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = source.width;
    canvas.height = source.height;
    render();
  }, [render, source.height, source.width]);

  const setMask = (next: Uint8ClampedArray) => {
    maskRef.current = next;
    setEditedMask(next);
    render();
  };

  const pointForEvent = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const bounds = canvas.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(source.width - 1, Math.floor(((event.clientX - bounds.left) / bounds.width) * source.width))),
      y: Math.max(0, Math.min(source.height - 1, Math.floor(((event.clientY - bounds.top) / bounds.height) * source.height))),
    };
  };

  const removeArea = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const point = pointForEvent(event);
    if (!point) return;
    const snapshot = new Uint8ClampedArray(maskRef.current);
    const nextUndo = [...undoRef.current, snapshot].slice(-MAX_UNDO);
    undoRef.current = nextUndo;
    setUndoStack(nextUndo);
    const threshold = sensitivity === 'low' ? 24 : sensitivity === 'high' ? 42 : 32;
    const next = removeConnectedColorRegion(source.originalPixels, maskRef.current, source.width, source.height, point.y * source.width + point.x, threshold);
    setMask(next);
  };

  const paint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const bounds = canvas.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * source.width;
    const y = ((event.clientY - bounds.top) / bounds.height) * source.height;
    const radius = Math.max(1, Math.min(source.width, source.height) * BRUSH_RATIOS[brushSize] / 2);
    const next = new Uint8ClampedArray(maskRef.current);
    const minX = Math.max(0, Math.floor(x - radius));
    const maxX = Math.min(source.width - 1, Math.ceil(x + radius));
    const minY = Math.max(0, Math.floor(y - radius));
    const maxY = Math.min(source.height - 1, Math.ceil(y + radius));
    for (let py = minY; py <= maxY; py += 1) {
      for (let px = minX; px <= maxX; px += 1) {
        if ((px - x) ** 2 + (py - y) ** 2 > radius ** 2) continue;
        const pixel = py * source.width + px;
        if (tool === 'restore') {
          // Restore the original alpha, not an opaque pixel. RGB is always
          // rendered from originalPixels, so Restore never invents artwork.
          next[pixel] = source.originalPixels[pixel * 4 + 3];
        } else if (source.backgroundColor) {
          // Smart Remove only lowers alpha for background-like pixels. A
          // foreground pixel outside the feather range keeps its current alpha.
          next[pixel] = smartRemoveAlpha(
            source.originalPixels,
            pixel,
            maskRef.current[pixel],
            source.backgroundColor,
            sensitivity,
          );
        }
      }
    }
    setMask(next);
  };

  const beginStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    if (tool === 'remove-area') {
      removeArea(event);
      return;
    }
    const snapshot = new Uint8ClampedArray(maskRef.current);
    const nextUndo = [...undoRef.current, snapshot].slice(-MAX_UNDO);
    undoRef.current = nextUndo;
    setUndoStack(nextUndo);
    drawingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    paint(event);
  };

  const endStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    drawingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const undo = () => {
    const previous = undoRef.current.at(-1);
    if (!previous) return;
    const nextUndo = undoRef.current.slice(0, -1);
    undoRef.current = nextUndo;
    setUndoStack(nextUndo);
    setMask(new Uint8ClampedArray(previous));
  };

  const reset = () => {
    undoRef.current = [];
    setUndoStack([]);
    setMask(new Uint8ClampedArray(initialMask));
  };

  const apply = () => {
    try {
      onApply(applyEditedBackgroundMask(result, editedMask).result);
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Could not apply the edited mask.');
    }
  };

  return (
    <section aria-labelledby="background-removal-editor-title" className="mt-5 border-y border-[#E9E2D5] py-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Adjust Background Removal</p>
          <h3 id="background-removal-editor-title" className="mt-1 text-lg font-semibold text-graphite-ink">Fix areas the automatic removal missed.</h3>
          <p className="mt-2 max-w-2xl text-xs leading-5 text-muted-foreground">Restore brings back the original logo pixels. Remove makes selected areas transparent. The Original Asset stays unchanged.</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="toolbar" aria-label="Mask editing tools">
        <button type="button" aria-pressed={tool === 'restore'} onClick={() => setTool('restore')} className={`min-h-11 px-4 py-2 text-xs font-semibold ${tool === 'restore' ? 'bg-[#27272A] text-white' : 'border border-[#D4D4D8] text-graphite-ink'}`}>Restore</button>
        <button type="button" aria-pressed={tool === 'remove'} disabled={!source.backgroundColor} onClick={() => setTool('remove')} title={!source.backgroundColor ? 'No solid background color was detected for Smart Remove.' : undefined} className={`min-h-11 px-4 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${tool === 'remove' ? 'bg-[#27272A] text-white' : 'border border-[#D4D4D8] text-graphite-ink'}`}>Smart Remove</button>
        <button type="button" aria-pressed={tool === 'remove-area'} onClick={() => setTool('remove-area')} className={`min-h-11 px-4 py-2 text-xs font-semibold ${tool === 'remove-area' ? 'bg-[#27272A] text-white' : 'border border-[#D4D4D8] text-graphite-ink'}`}>Remove Area</button>
      </div>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">
        Remove background-like pixels while protecting the logo. Restore brings back the original image alpha.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold text-graphite-ink">Sensitivity</span>
        {(['low', 'medium', 'high'] as const).map((level) => <button key={level} type="button" disabled={!source.backgroundColor} aria-pressed={sensitivity === level} onClick={() => setSensitivity(level)} className={`min-h-11 px-3 py-2 text-xs font-medium capitalize disabled:cursor-not-allowed disabled:opacity-40 ${sensitivity === level ? 'border border-solar-amber bg-[#FFF9ED]' : 'border border-[#D4D4D8]'}`}>{level}</button>)}
        <span className="text-xs text-muted-foreground">Medium is recommended.</span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold text-graphite-ink">Brush Size</span>
        {(['small', 'medium', 'large'] as const).map((size) => <button key={size} type="button" aria-pressed={brushSize === size} onClick={() => setBrushSize(size)} className={`min-h-11 px-3 py-2 text-xs font-medium ${brushSize === size ? 'border border-solar-amber bg-[#FFF9ED]' : 'border border-[#D4D4D8]'}`}>{size[0].toUpperCase() + size.slice(1)}</button>)}
      </div>

      <div className={`mt-5 flex min-h-64 w-full items-center justify-center overflow-auto border border-[#D4D4D8] p-3 sm:min-h-96 ${backgroundClass(previewBackground)}`}>
        <canvas ref={canvasRef} onPointerDown={beginStroke} onPointerMove={paint} onPointerUp={endStroke} onPointerCancel={endStroke} onPointerLeave={(event) => { if (drawingRef.current) paint(event); }} style={{ width: `${zoom}%`, height: 'auto' }} className="max-h-[70vh] min-w-0 max-w-none shrink-0 cursor-crosshair touch-none object-contain" aria-label="Background removal mask editor" />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3" aria-label="Canvas zoom">
        <label htmlFor="background-editor-zoom" className="text-xs font-semibold text-graphite-ink whitespace-nowrap">Zoom</label>
        <input id="background-editor-zoom" type="range" min="50" max="200" step="5" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} className="h-2 min-w-[180px] flex-1 accent-[#D99A2B]" aria-valuetext={`${zoom}%`} />
        <output htmlFor="background-editor-zoom" className="min-w-12 text-right text-xs font-semibold tabular-nums text-graphite-ink">{zoom}%</output>
        <button type="button" onClick={() => setZoom(100)} className="min-h-11 border border-[#D4D4D8] px-3 py-2 text-xs font-medium whitespace-nowrap">Reset zoom</button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Preview background">
        <span className="mr-1 text-xs font-semibold text-graphite-ink">Preview Background</span>
        {(['checkerboard', 'white', 'gray', 'black'] as const).map((background) => <button key={background} type="button" aria-pressed={previewBackground === background} onClick={() => setPreviewBackground(background)} className={`min-h-11 px-3 py-2 text-xs font-medium ${previewBackground === background ? 'border border-solar-amber bg-[#FFF9ED]' : 'border border-[#D4D4D8]'}`}>{background[0].toUpperCase() + background.slice(1)}</button>)}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" disabled={!undoStack.length} onClick={undo} className="inline-flex min-h-11 items-center gap-2 border border-[#D4D4D8] px-3 py-2 text-xs font-semibold disabled:cursor-default disabled:opacity-40"><Undo2 className="h-4 w-4" aria-hidden="true" />Undo</button>
        <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-2 border border-[#D4D4D8] px-3 py-2 text-xs font-semibold"><RotateCcw className="h-4 w-4" aria-hidden="true" />Reset</button>
        <span className="self-center text-xs text-muted-foreground">{undoStack.length}/{MAX_UNDO} undo steps</span>
      </div>
      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="inline-flex min-h-11 items-center justify-center border border-[#D4D4D8] px-4 py-2 text-xs font-semibold">Cancel</button>
        <button type="button" onClick={apply} className="inline-flex min-h-11 items-center justify-center bg-solar-amber px-4 py-2 text-xs font-semibold text-graphite-ink">Apply changes</button>
      </div>
    </section>
  );
}
