'use client';

import { WEBSITE_HEADER_SPECS, type HeaderFitMetrics, type WebsiteHeaderGeometry } from './website-header';

const ALPHA_THRESHOLD = 8;
type HeaderSpec = (typeof WEBSITE_HEADER_SPECS)[keyof typeof WEBSITE_HEADER_SPECS];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not load the website header preview.'));
    image.src = src;
  });
}

function fitImage(image: HTMLImageElement | HTMLCanvasElement, maxWidth: number, maxHeight: number) {
  const scale = Math.min(maxWidth / image.width, maxHeight / image.height);
  return { width: image.width * scale, height: image.height * scale, scale };
}

function findVisibleForegroundBounds(image: HTMLImageElement): { minX: number; minY: number; maxX: number; maxY: number } {
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth || image.width;
  canvas.height = image.naturalHeight || image.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Canvas is unavailable; the visible logo bounds could not be calculated.');
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  let minX = canvas.width; let minY = canvas.height; let maxX = -1; let maxY = -1;
  for (let y = 0; y < canvas.height; y += 1) {
    for (let x = 0; x < canvas.width; x += 1) {
      if (pixels[(y * canvas.width + x) * 4 + 3] > ALPHA_THRESHOLD) {
        minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
      }
    }
  }
  if (maxX < minX || maxY < minY) return { minX: 0, minY: 0, maxX: canvas.width - 1, maxY: canvas.height - 1 };
  return { minX, minY, maxX, maxY };
}

function createVisibleLogoCanvas(image: HTMLImageElement) {
  const bounds = findVisibleForegroundBounds(image);
  const canvas = document.createElement('canvas');
  canvas.width = bounds.maxX - bounds.minX + 1;
  canvas.height = bounds.maxY - bounds.minY + 1;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable; the visible logo could not be generated.');
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, -bounds.minX, -bounds.minY);
  return canvas;
}

function metrics(image: HTMLCanvasElement, spec: HeaderSpec): HeaderFitMetrics {
  const fit = fitImage(image, spec.maxLogoWidth, spec.maxLogoHeight);
  return { width: fit.width, height: fit.height, widthRatio: fit.width / spec.width, heightRatio: fit.height / spec.height, sourceAspectRatio: image.width / image.height, isVerticallyConstrained: fit.height >= spec.maxLogoHeight - 0.1, isHorizontallyConstrained: fit.width >= spec.maxLogoWidth - 0.1 };
}

function drawHeaderLogoInspection(context: CanvasRenderingContext2D, image: HTMLCanvasElement, x: number, y: number, panelWidth: number, panelHeight: number, spec: HeaderSpec, label: string) {
  const scale = 2;
  const headerHeight = spec.maxLogoHeight * scale + 48;
  const headerWidth = panelWidth;
  context.fillStyle = '#18181B'; context.font = '600 14px Arial'; context.fillText(label, x, y + 18);
  context.fillStyle = '#F7F4EE'; context.fillRect(x, y + 30, headerWidth, Math.min(panelHeight - 30, headerHeight));
  context.fillStyle = '#FFFFFF'; context.fillRect(x, y + 30, headerWidth, 14);
  context.fillStyle = '#DCD5C9'; context.fillRect(x, y + Math.min(panelHeight - 1, 30 + headerHeight) - 1, headerWidth, 1);
  const fit = fitImage(image, spec.maxLogoWidth * scale, spec.maxLogoHeight * scale);
  context.drawImage(image, x + 32, y + 30 + (Math.min(panelHeight - 30, headerHeight) - fit.height) / 2, fit.width, fit.height);
  context.fillStyle = '#A1A1AA'; context.fillRect(x + headerWidth - 150, y + 30 + Math.min(panelHeight - 30, headerHeight) / 2 - 5, 36, 10);
  context.fillRect(x + headerWidth - 100, y + 30 + Math.min(panelHeight - 30, headerHeight) / 2 - 5, 36, 10);
  context.fillRect(x + headerWidth - 50, y + 30 + Math.min(panelHeight - 30, headerHeight) / 2 - 5, 24, 10);
}

export async function createWebsiteHeaderPreviews(assetUrl: string): Promise<{ desktop: string; mobile: string; visibleLogo: string; geometry: WebsiteHeaderGeometry; contactSheet: string }> {
  const image = await loadImage(assetUrl);
  const visibleLogoCanvas = createVisibleLogoCanvas(image);
  const geometry = { desktop: metrics(visibleLogoCanvas, WEBSITE_HEADER_SPECS.desktop), mobile: metrics(visibleLogoCanvas, WEBSITE_HEADER_SPECS.mobile) };
  const desktopCanvas = document.createElement('canvas'); desktopCanvas.width = 1440; desktopCanvas.height = 80;
  const desktopContext = desktopCanvas.getContext('2d'); if (!desktopContext) throw new Error('Canvas is unavailable; the desktop header preview could not be generated.');
  desktopContext.fillStyle = '#F7F4EE'; desktopContext.fillRect(0, 0, 1440, 80);
  const desktopFit = fitImage(visibleLogoCanvas, 240, 48); desktopContext.drawImage(visibleLogoCanvas, 16, (80 - desktopFit.height) / 2, desktopFit.width, desktopFit.height);
  const mobileCanvas = document.createElement('canvas'); mobileCanvas.width = 390; mobileCanvas.height = 64;
  const mobileContext = mobileCanvas.getContext('2d'); if (!mobileContext) throw new Error('Canvas is unavailable; the mobile header preview could not be generated.');
  mobileContext.fillStyle = '#F7F4EE'; mobileContext.fillRect(0, 0, 390, 64);
  const mobileFit = fitImage(visibleLogoCanvas, 160, 36); mobileContext.drawImage(visibleLogoCanvas, 16, (64 - mobileFit.height) / 2, mobileFit.width, mobileFit.height);

  const sheet = document.createElement('canvas'); sheet.width = 1560; sheet.height = 520;
  const context = sheet.getContext('2d'); if (!context) throw new Error('Canvas is unavailable; the website header contact sheet could not be generated.');
  context.fillStyle = '#F7F4EE'; context.fillRect(0, 0, sheet.width, sheet.height);
  context.fillStyle = '#18181B'; context.font = '600 14px Arial'; context.fillText('VISIBLE LOGO · TRANSPARENT PADDING IGNORED', 32, 24); context.fillText('DESKTOP LOGO REGION · 2× INSPECTION · MAX 240 × 48', 408, 24); context.fillText('MOBILE LOGO REGION · 2× INSPECTION · MAX 160 × 36', 1008, 24);
  context.fillStyle = '#FFFFFF'; context.fillRect(32, 42, 336, 240); context.strokeStyle = '#DCD5C9'; context.strokeRect(32, 42, 336, 240);
  const assetFit = fitImage(visibleLogoCanvas, 304, 190); context.drawImage(visibleLogoCanvas, 48, 70 + (190 - assetFit.height) / 2, assetFit.width, assetFit.height);
  drawHeaderLogoInspection(context, visibleLogoCanvas, 408, 42, 560, 190, WEBSITE_HEADER_SPECS.desktop, 'Desktop native fitting · display overview scale ignored');
  drawHeaderLogoInspection(context, visibleLogoCanvas, 1008, 42, 520, 190, WEBSITE_HEADER_SPECS.mobile, 'Mobile native fitting · display overview scale ignored');
  context.fillStyle = '#52525B'; context.font = '12px Arial'; context.fillText('The inspection panels are the AI evidence. Desktop/mobile overview images are not used for size judgments.', 408, 268);
  context.fillText(`Measured desktop logo: ${Math.round(geometry.desktop.width)} × ${Math.round(geometry.desktop.height)}px`, 408, 300);
  context.fillText(`Measured mobile logo: ${Math.round(geometry.mobile.width)} × ${Math.round(geometry.mobile.height)}px`, 1008, 300);
  return { desktop: desktopCanvas.toDataURL('image/png'), mobile: mobileCanvas.toDataURL('image/png'), visibleLogo: visibleLogoCanvas.toDataURL('image/png'), geometry, contactSheet: sheet.toDataURL('image/png') };
}
