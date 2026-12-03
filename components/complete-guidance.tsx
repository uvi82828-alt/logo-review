'use client';

import type { LogoCheckStatus, LogoCheckTestType } from '@/lib/logo-check/types';

type Guidance = { issue: string; impact: string; fix: string; steps: string[] };

export function getCompleteGuidance(testType: LogoCheckTestType, status: LogoCheckStatus, issue: string | null, recommendation: string | null, label?: string): Guidance {
  if (status === 'pass') return { issue: 'No issue detected in this check.', impact: 'The tested scenario remains usable based on the available evidence.', fix: 'No adjustment required for this check.', steps: ['Keep the tested asset in the approved export set.'] };
  const fallbackIssue = issue || `${label || testType} needs a targeted revision.`;
  switch (testType) {
    case 'social_avatar': return { issue: fallbackIssue, impact: 'The brand may lose recognition or become cropped in common social profile images.', fix: 'Create an icon-only social avatar variant.', steps: ['Keep the main symbol.', 'Remove the full wordmark and secondary text.', 'Center the icon in a 1:1 canvas.', 'Keep about 10–15% safe space around the icon.'] };
    case 'website_header': return { issue: fallbackIssue, impact: 'The logo may become too small, crowded, or unreadable in desktop and mobile navigation.', fix: 'Create a compact horizontal header variant.', steps: ['Keep the icon and primary wordmark.', 'Remove the tagline.', 'Reduce vertical stacking.', 'Fit the logo within a compact horizontal lockup.'] };
    case 'background_readiness': return { issue: fallbackIssue, impact: 'The mark may lose contrast or disappear on one or more light or dark surfaces.', fix: 'Create a reversed version for dark backgrounds.', steps: ['Keep the main symbol structure.', 'Change dark text to a light version.', 'Preserve brand colors where contrast remains sufficient.', 'Test the final variant on dark gray and near-black backgrounds.'] };
    case 'small_size': return { issue: fallbackIssue, impact: 'Fine details or the wordmark may merge at compact interface, favicon, or small digital sizes.', fix: 'Create a simplified compact mark for small placements.', steps: ['Keep the most recognizable symbol or silhouette.', 'Remove details that merge at the failing size.', 'Use an icon-only construction when text is unreadable.', 'Test exports at 32px and 16px before delivery.'] };
    case 'monochrome': return { issue: fallbackIssue, impact: 'The logo may lose separation when color is removed for print, stamps, or one-color applications.', fix: 'Create a dedicated grayscale or one-color variant.', steps: ['Convert the mark to one controlled tone.', 'Strengthen separation between adjacent shapes.', 'Preserve the primary silhouette and wordmark.', 'Review the final export on white and black surfaces.'] };
    default: return { issue: fallbackIssue, impact: 'This issue may reduce reliable use of the logo in the tested context.', fix: recommendation || 'Prepare a corrected asset for this use case.', steps: ['Address the issue identified above.', 'Export the corrected variant with transparent background where applicable.', 'Retest the asset in the same scenario.'] };
  }
}

export function CompleteGuidanceBlock({ guidance }: { guidance: Guidance }) {
  return <div className="mt-5 grid gap-4 border-t border-[#E9E2D5] pt-4 sm:grid-cols-2">
    <div><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Issue</p><p className="mt-1 text-xs leading-5 text-graphite-ink">{guidance.issue}</p></div>
    <div><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Impact</p><p className="mt-1 text-xs leading-5 text-graphite-ink">{guidance.impact}</p></div>
    <div><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Fix</p><p className="mt-1 text-xs leading-5 text-graphite-ink">{guidance.fix}</p></div>
    <div><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">How to fix</p><ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-5 text-graphite-ink">{guidance.steps.map((step) => <li key={step}>{step}</li>)}</ul></div>
  </div>;
}
