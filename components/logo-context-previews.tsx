'use client';

import type { LogoCheckVariantId } from '@/lib/logo-check/image-pipeline';
import Image from 'next/image';

interface LogoContextPreviewsProps {
  variants: Record<LogoCheckVariantId, string>;
  assetMode: 'original' | 'prepared';
}

interface PreviewItem {
  id: LogoCheckVariantId;
  label: string;
  width: number;
  height: number;
  surface: string;
}

interface PreviewGroup {
  title: string;
  description: string;
  items: PreviewItem[];
  layout: string;
}

function previewGroups(): PreviewGroup[] {
  return [
    {
      title: 'Grayscale & one-color',
      description: 'Inspect grayscale, solid black, and reversed white renditions.',
      layout: 'grid grid-cols-1 gap-3 sm:grid-cols-3',
      items: [
        { id: 'grayscale', label: 'Grayscale', width: 320, height: 240, surface: 'bg-white' },
        { id: 'black_only', label: 'Black only', width: 320, height: 240, surface: 'bg-white' },
        { id: 'white_only', label: 'White only', width: 320, height: 240, surface: 'bg-[#18181B]' },
      ],
    },
    {
      title: 'Social avatar crops',
      description: 'Check how the artwork sits inside circular, square, and rounded-square avatar formats.',
      layout: 'grid grid-cols-2 gap-4 sm:grid-cols-3',
      items: [
        { id: 'avatar_circle', label: 'Circle', width: 256, height: 256, surface: 'bg-[#F4F4F5]' },
        { id: 'avatar_square', label: 'Square', width: 256, height: 256, surface: 'bg-[#F4F4F5]' },
        { id: 'avatar_rounded_square', label: 'Rounded square', width: 256, height: 256, surface: 'bg-[#F4F4F5]' },
      ],
    },
    {
      title: 'Website header placement',
      description: 'Preview centered placement in wide desktop and mobile header proportions.',
      layout: 'grid grid-cols-1 gap-3',
      items: [
        { id: 'header_desktop', label: 'Desktop header', width: 600, height: 96, surface: 'bg-white' },
        { id: 'header_mobile', label: 'Mobile header', width: 390, height: 56, surface: 'bg-white' },
      ],
    },
  ];
}

function PreviewFigure({ item, src }: { item: PreviewItem; src: string }) {
  const isCompact = item.id.startsWith('size_');
  const isAvatar = item.id.startsWith('avatar_');
  const imageStyle = isCompact
    ? { width: item.width, height: 'auto' as const, maxWidth: '100%' }
    : isAvatar
      ? { width: 96, height: 96 }
      : undefined;

  return (
    <figure className="min-w-0">
      <div className={`flex min-h-24 items-center justify-center overflow-hidden border border-[#E9E2D5] ${item.surface} ${isAvatar ? 'mx-auto aspect-square w-24' : ''}`}>
        <Image
          src={src}
          alt={`${item.label} logo preview`}
          width={item.width}
          height={item.height}
          unoptimized
          loading="lazy"
          className={isCompact
            ? 'max-w-full object-contain'
            : isAvatar
              ? 'h-full w-full object-contain'
              : 'block h-auto max-h-40 w-full object-contain'}
          style={imageStyle}
        />
      </div>
      <figcaption className="mt-2 whitespace-nowrap text-center text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
        {item.label}
      </figcaption>
    </figure>
  );
}

export function LogoContextPreviews({ variants, assetMode }: LogoContextPreviewsProps) {
  return (
    <section aria-labelledby="logo-context-previews-title" className="mt-8 border-t border-[#E9E2D5] pt-6">
      <div className="max-w-2xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-solar-amber">Visual applications</p>
        <h3 id="logo-context-previews-title" className="mt-1 text-lg font-semibold text-graphite-ink">
          Preview your logo in common contexts
        </h3>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          These previews are generated locally from your uploaded file. They help you inspect the artwork; they are not automated pass/fail judgments.
        </p>
        <p className="mt-2 text-[10px] leading-5 text-muted-foreground">
          {assetMode === 'prepared' ? 'Tested using the prepared transparent asset.' : 'Tested using the original asset.'}
        </p>
      </div>

      <div className="mt-5">
        {previewGroups().map((group, index) => (
          <section key={group.title} aria-labelledby={`logo-preview-group-${index}`} className="border-t border-[#E9E2D5] py-5 last:border-b">
            <div className="grid gap-4 sm:grid-cols-[minmax(140px,0.7fr)_minmax(0,1.5fr)] sm:gap-6">
              <div>
                <h4 id={`logo-preview-group-${index}`} className="text-[10px] font-semibold uppercase tracking-[0.14em] text-graphite-ink">
                  {String(index + 1).padStart(2, '0')} — {group.title}
                </h4>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {group.description}
                </p>
              </div>
              <div className={group.layout}>
                {group.items.map((item) => (
                  <PreviewFigure key={item.id} item={item} src={variants[item.id]} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
