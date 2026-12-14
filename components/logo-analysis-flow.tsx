'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signIn, useSession } from 'next-auth/react';
import { UploadZone } from '@/components/upload-zone';
import { BrandInfoForm } from '@/components/brand-info-form';
import { Loader2, X } from 'lucide-react';
import { analytics, trackSiteEvent } from '@/lib/analytics';
import { type AiModelId } from '@/lib/ai-models';
import { COMPLETE_CHECK_COST, QUICK_REVIEW_COST } from '@/lib/entitlements';
import type { BrandInfo, AnalysisGoal } from '@/lib/types';

type AnalysisState = 'upload' | 'brand-info' | 'analyzing';

export function LogoAnalysisFlow() {
  const router = useRouter();
  const { data: session } = useSession();

  // Derive format from MIME type first, fall back to filename extension.
  // SVG is converted to PNG before upload, so it always reports 'png'.
  function getFormatFromFile(file: File): string {
    if (file.type === 'image/svg+xml') return 'png';
    const mimeMap: Record<string, string> = {
      'image/png': 'png',
      'image/jpeg': 'jpg',
    };
    const fromMime = mimeMap[file.type];
    if (fromMime) return fromMime;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    return ext === 'jpeg' ? 'jpg' : ext;
  }

  // Convert SVG data URL to PNG via canvas (OpenRouter can't ingest SVG).
  async function convertSvgToPng(svgDataUrl: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 1024;
          const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round((img.width || 1) * scale));
          canvas.height = Math.max(1, Math.round((img.height || 1) * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Canvas not supported'));
            return;
          }
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/png'));
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error('Failed to load SVG image'));
      img.src = svgDataUrl;
    });
  }
  
  // State management
  const [state, setState] = useState<AnalysisState>('upload');
  const [selectedModel, setSelectedModel] = useState<AiModelId>('luna');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);
  const [isPreprocessing, setIsPreprocessing] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showGuestLoginModal, setShowGuestLoginModal] = useState(false);
  const [showInsufficientCreditsModal, setShowInsufficientCreditsModal] = useState(false);


  
  const userTier = session?.user?.tier || 'free';
  const userCredits = session?.user?.priority_credits ?? 0;
  const isPaidUser = userTier === 'plus' || userTier === 'pro';
  const canUseTerra = userTier === 'pro' || (userTier === 'plus' && userCredits > 0);
  const billingNotice = session
    ? selectedModel === 'luna'
      ? `This Quick Review uses ${QUICK_REVIEW_COST} Credits. Credits are refunded automatically if the analysis cannot be completed.`
      : `This Detailed Review uses ${COMPLETE_CHECK_COST} Credits. Credits are refunded automatically if the analysis cannot be completed.`
    : 'This Quick Review is free for guests. No account Credits will be charged.';
  
  const handleModelSelect = (modelId: AiModelId) => {
    if (modelId === 'terra') {
      if (!session) {
        alert('Please sign in to use Deep Review. Deep Review is available for Plus and Pro users.');
        return;
      }
      
      if (userTier === 'free') {
        const upgrade = confirm(
          'Deep Review requires a Plus or Pro plan.\n\n' +
          'Plus: $6.99/month - 800 Credits\n' +
          'Pro: $14.99/month - 2,000 Credits\n\n' +
          'Would you like to view pricing?'
        );
        if (upgrade) {
          window.location.href = '/pricing';
        }
        return;
      }
      
      if (userTier === 'plus' && userCredits <= 0) {
        alert('You have used all your Deep Reviews for this month. Upgrade to Pro for unlimited access.');
        return;
      }
    }
    
    setSelectedModel(modelId);
  };

  const handleUpload = async (file: File) => {
    setIsPreprocessing(true);
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => typeof reader.result === 'string'
          ? resolve(reader.result)
          : reject(new Error('Could not read the selected image.'));
        reader.onerror = () => reject(reader.error || new Error('Could not read the selected image.'));
        reader.readAsDataURL(file);
      });
      // Upload only prepares a local preview. Full image preprocessing and AI
      // analysis are deferred until the user explicitly clicks Analyze.
      const finalDataUrl = file.type === 'image/svg+xml'
        ? await convertSvgToPng(
            base64.startsWith('data:image/svg+xml')
              ? base64
              : `data:image/svg+xml;base64,${base64.slice(base64.indexOf(',') + 1)}`,
          )
        : base64;
      setUploadedFile(file);
      setUploadedLogo(finalDataUrl);
      setState('brand-info');
      analytics.trackLogoUpload(file.name.split('.').pop() || 'unknown', file.size);
    } catch (err) {
      console.error('Logo file preview error:', err);
      setUploadedFile(null);
      setUploadedLogo(null);
      const message = err instanceof Error ? err.message : 'Could not preview this image.';
      alert(`${message} Please upload a valid JPG, PNG, or SVG file.`);
    } finally {
      setIsPreprocessing(false);
    }
  };

  const handleBrandInfoSubmit = async (data: { brandInfo: BrandInfo; analysisGoal?: AnalysisGoal }, selectedFocusTags?: string[]) => {
    if (!uploadedLogo || !uploadedFile) {
      alert('Please upload a logo first');
      return;
    }
    if (isAnalyzing) return;

    setState('analyzing');
    setIsAnalyzing(true);
    analytics.trackAnalyzeStart();
    trackSiteEvent('task_start');

    try {
      // The AI review uses the original uploaded preview. Do not run the
      // optional local background-segmentation pipeline here: complex logos can
      // be routed to a browser-side segmentation model and fail before the
      // actual analysis request is sent. Background preparation remains
      // available in Complete Logo Check as a separate, explicit workflow.
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          logo: uploadedLogo,
          format: getFormatFromFile(uploadedFile),
          filename: uploadedFile.name,
          model: selectedModel,
          brand_info: data.brandInfo,
          analysis_goal: data.analysisGoal,
          focus_tags: selectedFocusTags,
        }),
      });

      const result = await response.json() as { 
        success?: boolean;
        code?: string;
        error?: string;
        data?: { id: string; overall_score: number; [key: string]: unknown };
      };

      if (!response.ok || !result.data) {
        if (response.status === 402 || result.code === 'INSUFFICIENT_CREDITS') {
          setShowInsufficientCreditsModal(true);
          setState('brand-info');
          setIsAnalyzing(false);
          return;
        }
        if (response.status === 429) {
          setShowGuestLoginModal(true);
          setState('brand-info');
          setIsAnalyzing(false);
          return;
        }
        throw new Error(result.error || 'Analysis failed');
      }

      analytics.trackAnalyzeSuccess(result.data.id, result.data.overall_score);
      trackSiteEvent('task_complete');
      window.sessionStorage.setItem(`logo-review:${result.data.id}`, JSON.stringify(result.data));
      router.push(`/report/${result.data.id}`);
    } catch (error) {
      console.error('Analysis error:', error);
      analytics.trackAnalyzeError(error instanceof Error ? error.message : 'Unknown error');
      trackSiteEvent('task_error', { reason: 'analysis_failed' });
      const reason = error instanceof Error ? error.message : 'Unknown error';
      alert(
        reason && reason !== 'Analysis failed'
          ? `Analysis failed: ${reason}`
          : 'Analysis failed. Please try again.'
      );
      setState('brand-info');
      setIsAnalyzing(false);
    }
  };

  const handleBackToUpload = () => {
    setState('upload');
    setUploadedFile(null);
    setUploadedLogo(null);
  };

  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-6 shadow-[0_18px_60px_rgba(55,42,22,0.14)]">
      <h2 className="mb-2 text-xl font-semibold text-graphite-ink">
        {state === 'upload' && 'Review Your Logo'}
        {state === 'brand-info' && 'Tell us about your brand'}
        {state === 'analyzing' && 'Analyzing your logo...'}
      </h2>
      {state !== 'analyzing' && (
        <p className="mb-4 text-xs text-muted-foreground">No sign-up required · 3 free Quick Reviews per IP each month</p>
      )}

      {/* State: Upload */}
      {state === 'upload' && (
        <UploadZone onUpload={handleUpload} isUploading={isPreprocessing} />
      )}

      {/* State: Brand Info Form */}
      {state === 'brand-info' && (
        <>
          <div className="mb-5"><button type="button" onClick={handleBackToUpload} className="group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E9E2D5] bg-[#F7F4EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2" aria-label={`Preview of ${uploadedFile?.name || 'uploaded logo'}. Click to change image.`}>{uploadedLogo && <img src={uploadedLogo} alt={`Preview of ${uploadedFile?.name || 'uploaded logo'}`} className="h-full w-full object-contain p-10 transition-transform group-hover:scale-[1.02]" />}<span className="absolute inset-x-5 bottom-5 truncate rounded-lg bg-graphite-ink/85 px-3 py-2 text-sm font-semibold text-white backdrop-blur">{uploadedFile?.name} · Click to change</span></button></div>
          {isPaidUser && (
            <div className="mb-5 rounded-lg border border-border p-3">
              <p className="mb-2 text-sm font-medium text-foreground">Analysis depth</p>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" aria-pressed={selectedModel === 'luna'}
                  onClick={() => handleModelSelect('luna')}
                  className={`min-h-11 rounded-md border px-3 py-2 text-sm font-semibold ${selectedModel === 'luna' ? 'border-solar-amber bg-solar-amber/10 text-graphite-ink' : 'border-border hover:border-solar-amber/50'}`}>
                  Brief review
                </button>
                <button type="button" aria-pressed={selectedModel === 'terra'} disabled={!canUseTerra}
                  onClick={() => handleModelSelect('terra')}
                  className={`min-h-11 rounded-md border px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${selectedModel === 'terra' ? 'border-solar-amber bg-solar-amber/10 text-graphite-ink' : 'border-border hover:border-solar-amber/50'}`}>
                  Detailed review
                </button>
              </div>
              {!canUseTerra && userTier === 'plus' && (
                <p className="mt-2 text-xs text-muted-foreground">No detailed reviews remain in this billing cycle.</p>
              )}
            </div>
          )}
          {selectedModel === 'luna' ? (
            <div className="space-y-5">
              <p className="text-sm text-muted-foreground">Review four design dimensions: clarity, composition, color and distinctiveness. Real-world readiness is checked separately.</p>
              <p className="rounded-lg border border-solar-amber/25 bg-solar-amber/10 px-4 py-3 text-xs leading-5 text-graphite-ink">
                {billingNotice}
              </p>
              <button type="button" disabled={isAnalyzing}
                onClick={() => handleBrandInfoSubmit({ brandInfo: { name: 'Logo', industry: 'General', product_service: 'Logo design', keywords: [] } })}
                className="min-h-12 w-full rounded-xl bg-solar-amber px-5 py-3 font-bold text-graphite-ink disabled:cursor-not-allowed disabled:opacity-50">
                {session ? `Analyze Logo · ${QUICK_REVIEW_COST} Credits` : 'Analyze Logo · Free'}
              </button>
            </div>
          ) : (
            <BrandInfoForm
              onSubmit={handleBrandInfoSubmit}
              onBack={handleBackToUpload}
              isLoading={isAnalyzing}
              billingNotice={billingNotice}
            />
          )}
        </>
      )}

      {/* State: Analyzing */}
      {state === 'analyzing' && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="h-12 w-12 animate-spin text-solar-amber mb-4" />
          <p className="text-lg font-medium text-foreground">Analyzing your logo...</p>
          <p className="text-sm text-muted-foreground mt-2">This may take up to 30 seconds</p>
        </div>
      )}

      {showGuestLoginModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-ink/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guest-login-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowGuestLoginModal(false);
          }}
        >
          <div className="relative w-full max-w-md rounded-2xl border border-[#E9E2D5] bg-[#FFFDF9] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              aria-label="Close sign-in dialog"
              title="Close"
              onClick={() => setShowGuestLoginModal(false)}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-[#F7F4EE] hover:text-foreground"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="mb-5 pr-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-solar-amber">Free guest limit reached</p>
              <h2 id="guest-login-modal-title" className="text-2xl font-semibold tracking-tight text-graphite-ink">
                Sign in to keep reviewing
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                You&apos;ve used all 3 free Quick Reviews available without an account. Sign in to continue reviewing logos without the guest IP limit.
              </p>
            </div>
            <div className="mb-6 space-y-3 rounded-xl bg-[#F7F4EE] p-4 text-sm text-graphite-ink">
              <p>Signed-in users use their account access instead of the 3-review guest limit.</p>
              <p>You can continue with the free account tier after signing in, or choose a paid plan later.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row-reverse">
              <button
                type="button"
                onClick={() => signIn('google', { callbackUrl: window.location.href })}
                className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-solar-amber px-5 py-3 text-center text-sm font-bold text-graphite-ink transition-colors hover:bg-solar-amber/90"
              >
                Sign in with Google
              </button>
              <button
                type="button"
                onClick={() => setShowGuestLoginModal(false)}
                className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl border border-[#D9D0C2] px-5 py-3 text-sm font-semibold text-graphite-ink transition-colors hover:bg-[#F7F4EE]"
              >
                Not now
              </button>
            </div>
          </div>
        </div>
      )}
      {showInsufficientCreditsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#27272A]/55 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="insufficient-credits-modal-title"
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
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">
                  {selectedModel === 'terra' ? 'Detailed Logo Review' : 'Quick Logo Review'}
                </p>
                <h2 id="insufficient-credits-modal-title" className="mt-2 text-2xl font-semibold tracking-tight text-graphite-ink">
                  Not enough Credits
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  You need more Credits to run this review. Recharge your account to continue analyzing this logo.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-y border-[#E9E2D5] py-4 text-sm">
                <span className="text-muted-foreground">
                  {selectedModel === 'terra' ? 'Detailed Logo Review' : 'Quick Logo Review'}
                </span>
                <span className="font-semibold text-graphite-ink">
                  {selectedModel === 'terra' ? COMPLETE_CHECK_COST : QUICK_REVIEW_COST} Credits
                </span>
              </div>
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowInsufficientCreditsModal(false)}
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#D9D0C2] px-5 py-3 text-sm font-semibold text-graphite-ink transition-colors hover:bg-[#F7F4EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2"
                >
                  Not now
                </button>
                <Link
                  href="/pricing?reason=insufficient_credits"
                  onClick={() => setShowInsufficientCreditsModal(false)}
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-solar-amber px-5 py-3 text-sm font-semibold text-graphite-ink transition-colors hover:bg-solar-amber/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2"
                >
                  Recharge Credits
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
