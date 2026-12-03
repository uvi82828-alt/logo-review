'use client';

import { useRef, useState } from 'react';
import { AlertCircle, FileImage, Loader2, Upload } from 'lucide-react';
import { LogoAssetPreparation } from '@/components/logo-asset-preparation';
import { BackgroundRemovalEditor } from '@/components/background-removal-editor';
import { preprocessLogoFile, type LogoImagePreprocessing } from '@/lib/logo-check/image-pipeline';
import { ASSET_EXPORT_COST } from '@/lib/entitlements';

export function Step0AssetPreparationTool() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<LogoImagePreprocessing | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [assetMode, setAssetMode] = useState<'original' | 'prepared'>('prepared');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isEditingBackground, setIsEditingBackground] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inspectFile = async (file: File, backgroundRemoval: 'auto' | 'original' | 'force' = 'auto') => {
    setError(null);
    setResult(null);
    setUploadedFile(file);
    setUploadedPreview(URL.createObjectURL(file));
    setAssetMode(backgroundRemoval === 'original' ? 'original' : 'prepared');
    setIsProcessing(true);
    try {
      const nextResult = await preprocessLogoFile(file, { backgroundRemoval });
      setAssetMode(
        backgroundRemoval === 'force'
          ? 'prepared'
          : backgroundRemoval === 'original'
            ? 'original'
            : nextResult.prepared_asset.transparency === 'none' ? 'original' : 'prepared',
      );
      setResult(nextResult);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not inspect this file. Please try another image.');
    } finally {
      setIsProcessing(false);
    }
  };

  const exportSelectedAsset = async () => {
    if (!result || !uploadedFile) return;
    const reservationId = crypto.randomUUID();
    let authorization: Response;
    try {
      authorization = await fetch('/api/asset-export', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ reservationId }),
      });
    } catch {
      window.alert('Unable to authorize this export. Please check your connection and try again.');
      return;
    }
    const payload = await authorization.json().catch(() => ({})) as { error?: string };
    if (!authorization.ok) {
      if (authorization.status === 401) {
        window.alert('Please sign in before exporting your edited logo.');
      } else if (authorization.status === 402) {
        window.alert(payload.error ?? `You need ${ASSET_EXPORT_COST} credits to export this logo.`);
      } else {
        window.alert(payload.error ?? 'Unable to authorize this export. Please try again.');
      }
      return;
    }

    const preparation = result.prepared_asset;
    const source = assetMode === 'original'
      ? preparation.originalUrl
      : preparation.candidateUrl && preparation.backgroundRemovalStatus === 'review'
        ? preparation.candidateUrl
        : preparation.preparedUrl;
    const extension = assetMode === 'original'
      ? (uploadedFile.name.split('.').pop() || 'png').toLowerCase().replace('jpeg', 'jpg')
      : 'png';
    const baseName = uploadedFile.name.replace(/\.[^/.]+$/, '') || 'logo';
    const link = document.createElement('a');
    link.href = source;
    link.download = `${baseName}-${assetMode === 'prepared' ? 'prepared' : 'original'}.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const reset = () => {
    setResult(null);
    setUploadedFile(null);
    setUploadedPreview(null);
    setError(null);
    setAssetMode('prepared');
    setIsEditingBackground(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-5xl">
      <section className="mb-6 border-y border-[#E9E2D5] py-5" aria-labelledby="step0-tool-heading">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Asset preparation</p>
        <h2 id="step0-tool-heading" className="mt-1 text-xl font-semibold text-graphite-ink">Prepare a clean logo asset before testing</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">Inspect transparency, keep the original unchanged, prepare a testing copy, and export the selected asset as a production-ready file.</p>
      </section>

      {!result && (
        <div
          aria-busy={isProcessing}
          onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
          onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsDragging(false); }}
          onDrop={(event) => { event.preventDefault(); setIsDragging(false); const file = event.dataTransfer.files[0]; if (file) void inspectFile(file); }}
          className={`relative rounded-2xl border-2 border-dashed text-center transition-colors ${uploadedPreview ? 'aspect-square overflow-hidden p-0' : 'px-5 py-12 sm:px-10'} ${isDragging ? 'border-solar-amber bg-[#FFF9ED]' : 'border-[#D4D4D8] bg-white hover:border-solar-amber'} ${isProcessing ? 'opacity-70' : ''}`}
        >
          <input ref={inputRef} type="file" accept=".png,.jpg,.jpeg,.svg" className="absolute inset-0 z-30 h-full w-full cursor-pointer opacity-0" aria-label="Choose a logo file for asset preparation" tabIndex={-1} disabled={isProcessing} onChange={(event) => { const file = event.currentTarget.files?.[0]; if (file) void inspectFile(file); event.currentTarget.value = ''; }} />
          {uploadedPreview ? <button type="button" onClick={() => inputRef.current?.click()} className="absolute inset-0 z-10 flex h-full w-full items-center justify-center overflow-hidden bg-white"><img src={uploadedPreview} alt={`${uploadedFile?.name || 'Uploaded'} logo preview`} className="h-full w-full object-contain p-10" /><span className="absolute inset-x-5 bottom-5 truncate rounded-lg bg-graphite-ink/85 px-3 py-2 text-sm font-semibold text-white">{uploadedFile?.name} · Click to replace</span></button> : <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F4F5]">
            {isProcessing ? <Loader2 className="h-8 w-8 animate-spin text-solar-amber" aria-hidden="true" /> : isDragging ? <FileImage className="h-8 w-8 text-solar-amber" aria-hidden="true" /> : <Upload className="h-8 w-8 text-[#71717A]" aria-hidden="true" />}
          </div>}
          {!uploadedPreview && <p className="mt-5 text-lg font-semibold text-graphite-ink">{isProcessing ? 'Preparing your logo…' : isDragging ? 'Drop your logo here' : 'Drop your logo here'}</p>}
          {!uploadedPreview && <p className="mt-2 text-sm text-muted-foreground">or click below to select a PNG, JPG, or SVG file</p>}
          {!uploadedPreview && <button type="button" disabled={isProcessing} onClick={() => inputRef.current?.click()} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-solar-amber px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-solar-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60">{isProcessing ? 'Preparing…' : 'Choose a logo file'}</button>}
          {!uploadedPreview && <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground"><span>Supported: PNG, JPG, SVG</span><span aria-hidden="true">·</span><span>Max size: 5 MB</span></div>}
        </div>
      )}

      {error && <p role="alert" className="mt-5 flex items-center justify-center gap-2 text-sm leading-6 text-warning-orange"><AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /><span>{error}</span></p>}

      {result && !isEditingBackground && (
        <LogoAssetPreparation
          result={result}
          standalone
          isPreparing={isProcessing}
          assetMode={assetMode}
          assetConfirmed={false}
          onContinue={() => undefined}
          onExport={exportSelectedAsset}
          onTryAutomaticRemoval={uploadedFile ? () => void inspectFile(uploadedFile, 'force') : undefined}
          onAdjustBackground={() => setIsEditingBackground(true)}
          onUseOriginal={() => setAssetMode('original')}
          onUsePrepared={() => setAssetMode('prepared')}
        />
      )}

      {result && isEditingBackground && (
        <BackgroundRemovalEditor
          result={result}
          source={result.background_removal_source}
          onCancel={() => setIsEditingBackground(false)}
          onApply={(updatedResult) => {
            setResult(updatedResult);
            setAssetMode('prepared');
            setIsEditingBackground(false);
          }}
        />
      )}

      {result && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E2D5] pt-5">
          <p className="text-xs text-muted-foreground">Your original file remains unchanged. You can export again after switching the selected asset.</p>
          <button type="button" onClick={reset} className="inline-flex min-h-11 items-center justify-center px-3 py-2 text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-graphite-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber">Prepare another logo</button>
        </div>
      )}
    </div>
  );
}
