'use client';

import { useEffect, useRef, useState } from 'react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { AlertCircle, FileImage, Loader2, Upload, X } from 'lucide-react';
import { FileReadinessPanel } from '@/components/file-readiness-panel';
import { LogoAssetPreparation } from '@/components/logo-asset-preparation';
import { preprocessLogoFile, type LogoImagePreprocessing } from '@/lib/logo-check/image-pipeline';
import { BackgroundRemovalEditor } from '@/components/background-removal-editor';

export function FileReadinessTool() {
  const { data: session, status: sessionStatus } = useSession();
  const inputRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<LogoImagePreprocessing | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [assetMode, setAssetMode] = useState<'original' | 'prepared'>('prepared');
  const [assetConfirmed, setAssetConfirmed] = useState(false);
  const [isEditingBackground, setIsEditingBackground] = useState(false);
  const [isStartingCheck, setIsStartingCheck] = useState(false);
  const [showInsufficientCreditsModal, setShowInsufficientCreditsModal] = useState(false);

  const inspectFile = async (file: File, backgroundRemoval: 'auto' | 'original' | 'force' = 'auto') => {
    setError(null);
    setResult(null);
    setUploadedFile(file);
    setAssetMode(backgroundRemoval === 'force' ? 'prepared' : backgroundRemoval === 'original' ? 'original' : 'prepared');
    setAssetConfirmed(false);
    setIsEditingBackground(false);
    setIsProcessing(true);
    try {
      const readiness = await preprocessLogoFile(file, { backgroundRemoval });
      setAssetMode(
        backgroundRemoval === 'force'
          ? 'prepared'
          : backgroundRemoval === 'original'
            ? 'original'
            : readiness.prepared_asset.transparency === 'none' ? 'original' : 'prepared',
      );
      setResult(readiness);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not inspect this file. Please try another image.');
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reportId = params.get('reportId');
    if (params.get('from') !== 'quick' || !reportId) return;
    const source = window.sessionStorage.getItem(`logo-review:complete-source:${reportId}`);
    if (!source) return;
    let cancelled = false;
    fetch(source).then((response) => response.blob()).then((blob) => {
      if (!cancelled) void inspectFile(new File([blob], 'quick-review-logo.png', { type: blob.type || 'image/png' }));
    }).catch(() => undefined);
    return () => { cancelled = true; };
  // The handoff source is intentionally read once when arriving from Quick Review.
  }, []);

  const reset = () => {
    setResult(null);
    setUploadedFile(null);
    setError(null);
    setAssetMode('prepared');
    setAssetConfirmed(false);
    setIsEditingBackground(false);
    setIsStartingCheck(false);
    setShowInsufficientCreditsModal(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleCompleteCheck = async () => {
    if (sessionStatus === 'loading') return;
    if (!session) {
      const callbackUrl = `${window.location.pathname}${window.location.search}`;
      window.location.assign(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
      return;
    }
    if (isStartingCheck || assetConfirmed) return;

    setError(null);
    setIsStartingCheck(true);
    let reservationId: string | null = null;
    try {
      const reservationResponse = await fetch('/api/logo-check/complete-check/credits', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      const reservation = await reservationResponse.json() as {
        success?: boolean;
        reservationId?: string;
        error?: string;
      };
      if (!reservationResponse.ok || !reservation.success || !reservation.reservationId) {
        if (reservationResponse.status === 402) {
          setShowInsufficientCreditsModal(true);
          return;
        }
        throw new Error(reservation.error ?? 'Could not start the Complete Logo Check.');
      }
      reservationId = reservation.reservationId;

      const finalizeResponse = await fetch('/api/logo-check/complete-check/credits', {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({ reservationId }),
      });
      if (!finalizeResponse.ok) throw new Error('The Credit charge could not be confirmed. Your Credits will be restored.');

      setAssetConfirmed(true);
    } catch (caught) {
      if (reservationId) {
        await fetch('/api/logo-check/complete-check/credits', {
          method: 'DELETE',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          cache: 'no-store',
          body: JSON.stringify({ reservationId }),
        }).catch(() => undefined);
      }
      setAssetConfirmed(false);
      setError(caught instanceof Error ? caught.message : 'Could not start the Complete Logo Check.');
    } finally {
      setIsStartingCheck(false);
    }
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-5xl">
      {!result && (
        <section
          aria-labelledby="logo-asset-preparation-step-title"
          className="mb-5 border-y border-[#E9E2D5] py-5"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">
            Asset preparation
          </p>
          <h2
            id="logo-asset-preparation-step-title"
            className="mt-1 text-lg font-semibold text-graphite-ink"
          >
            Prepare Your Logo
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-5 text-muted-foreground">
            Upload your logo to check its background and prepare one shared copy for the checks below. Your original file stays unchanged.
          </p>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            Waiting for your logo file
          </p>
        </section>
      )}

      <div
        aria-busy={isProcessing}
        onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          const file = event.dataTransfer.files[0];
          if (file) void inspectFile(file);
        }}
        className={`mx-auto w-full max-w-2xl rounded-2xl border-2 border-dashed px-5 py-9 text-center transition-colors sm:px-10 sm:py-12 ${
          isDragging
            ? 'border-solar-amber bg-[#FFF9ED]'
            : 'border-[#D4D4D8] bg-white hover:border-solar-amber'
        } ${isProcessing ? 'opacity-70' : ''}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".png,.jpg,.jpeg,.webp,.svg"
          className="absolute inset-0 z-30 h-full w-full cursor-pointer opacity-0"
          aria-label="Choose a logo file to inspect"
          tabIndex={-1}
          disabled={isProcessing}
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) void inspectFile(file);
            event.currentTarget.value = '';
          }}
        />

        <button
          type="button"
          aria-label={result ? `Preview of ${result.metadata.original_filename}. Choose another logo file.` : 'Choose a logo file to inspect'}
          title={result ? 'Choose another logo file' : undefined}
          disabled={isProcessing}
          onClick={() => inputRef.current?.click()}
          className={`mx-auto mb-5 flex items-center justify-center transition-colors hover:bg-solar-amber/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-wait ${
            result
              ? 'aspect-square w-full max-w-2xl overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] p-3'
              : 'h-16 w-16 rounded-full bg-[#F4F4F5]'
          }`}
        >
          {isProcessing ? (
            <Loader2 className="h-8 w-8 animate-spin text-solar-amber" aria-hidden="true" />
          ) : result ? (
            <Image
              src={result.original_preview}
              alt={`Preview of ${result.metadata.original_filename}`}
              width={result.metadata.working_width}
              height={result.metadata.working_height}
              unoptimized
              className="h-auto max-h-40 w-auto max-w-full object-contain"
            />
          ) : isDragging ? (
            <FileImage className="h-8 w-8 text-solar-amber" aria-hidden="true" />
          ) : (
            <Upload className="h-8 w-8 text-[#71717A]" aria-hidden="true" />
          )}
        </button>

        <p className={`text-lg font-semibold text-graphite-ink ${result ? 'break-all' : ''}`}>
          {isProcessing
            ? 'Checking your logo file…'
            : result
              ? result.metadata.original_filename
              : isDragging
                ? 'Drop your logo here'
                : 'Drag & drop your logo here'}
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {isProcessing
            ? 'Inspecting dimensions, transparency, and file format in your browser.'
            : result
              ? 'Your file check is complete. Choose another logo to inspect.'
              : 'or click below to select a file'}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={isProcessing}
            onClick={() => inputRef.current?.click()}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-solar-amber px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-solar-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
          >
            {isProcessing ? 'Checking…' : result ? 'Choose another file' : 'Choose a logo file'}
          </button>

          {result && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center justify-center px-3 py-2 text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-graphite-ink"
            >
              Clear result
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span>Supported: PNG, JPG, WebP, SVG</span>
          <span aria-hidden="true">·</span>
          <span>Max size: 5 MB</span>
        </div>

        {error && (
          <p role="alert" className="mx-auto mt-5 flex max-w-lg items-center justify-center gap-2 text-sm leading-6 text-warning-orange">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}
      </div>

      {!result && !error && !isProcessing && (
        <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-5 text-muted-foreground">
          After you choose Analyze, the generated contact sheet—showing the source logo plus the exact 128px, 64px, 32px, and 16px PNG variants—is sent to the configured AI service. The source file is not sent separately, and LogoReview does not store the contact sheet.
        </p>
      )}

      {result && isEditingBackground && (
        <BackgroundRemovalEditor
          result={result}
          source={result.background_removal_source}
          onCancel={() => setIsEditingBackground(false)}
          onApply={(updatedResult) => {
            setResult(updatedResult);
            setAssetMode('prepared');
            setAssetConfirmed(false);
            setIsEditingBackground(false);
          }}
        />
      )}
      {result && !isEditingBackground && (
        <LogoAssetPreparation
          result={result}
          isPreparing={isProcessing}
          onTryAutomaticRemoval={uploadedFile ? () => void inspectFile(uploadedFile, 'force') : undefined}
          onAdjustBackground={() => setIsEditingBackground(true)}
          assetMode={assetMode}
          onUseOriginal={() => { setAssetMode('original'); setAssetConfirmed(false); }}
          onUsePrepared={() => { setAssetMode('prepared'); setAssetConfirmed(false); }}
          assetConfirmed={assetConfirmed}
          isStartingCheck={isStartingCheck}
          onContinue={handleCompleteCheck}
        />
      )}
      {result && assetConfirmed && <FileReadinessPanel result={result} assetMode={assetMode} />}

      {showInsufficientCreditsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#27272A]/55 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="file-readiness-credits-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowInsufficientCreditsModal(false);
          }}
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#E9E2D5] bg-[#FFFDF9] shadow-[0_24px_80px_rgba(39,39,42,0.28)]">
            <div className="h-1.5 bg-solar-amber" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <button
                type="button"
                aria-label="Close Credits dialog"
                title="Close"
                onClick={() => setShowInsufficientCreditsModal(false)}
                className="absolute right-4 top-5 flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-[#F7F4EE] hover:text-graphite-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="pr-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Complete Logo Check</p>
                <h2 id="file-readiness-credits-title" className="mt-2 text-2xl font-semibold tracking-tight text-graphite-ink">
                  Not enough Credits
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  You need 40 Credits to run the Complete Logo Check. Recharge your account to continue reviewing this logo.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-y border-[#E9E2D5] py-4 text-sm">
                <span className="text-muted-foreground">Complete Logo Check</span>
                <span className="font-semibold text-graphite-ink">40 Credits</span>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowInsufficientCreditsModal(false)}
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#D9D0C2] px-5 py-3 text-sm font-semibold text-graphite-ink transition-colors hover:bg-[#F7F4EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2"
                >
                  Not now
                </button>
                <button
                  type="button"
                  onClick={() => window.location.assign('/pricing?reason=insufficient_credits')}
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-solar-amber px-5 py-3 text-sm font-semibold text-graphite-ink transition-colors hover:bg-solar-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2"
                >
                  Recharge Credits
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
