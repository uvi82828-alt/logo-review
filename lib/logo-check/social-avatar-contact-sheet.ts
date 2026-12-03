'use client';

import {
  calculateSocialAvatarGeometry,
  calculateVisibleForegroundBounds,
  SOCIAL_AVATAR_ACTUAL_SIZE,
  SOCIAL_AVATAR_SIZE,
  type SocialAvatarGeometry,
  type SocialAvatarRenderRect,
} from './social-avatar';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not load the social avatar preview.'));
    image.src = src;
  });
}

function drawCircleBoundary(context: CanvasRenderingContext2D, x: number, y: number, size: number) {
  context.beginPath();
  context.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
  context.stroke();
}

function drawPreviewBackground(context: CanvasRenderingContext2D, x: number, y: number, size: number) {
  context.fillStyle = '#F4F4F5';
  context.fillRect(x, y, size, size);
}

function getContext(canvas: HTMLCanvasElement, message: string): CanvasRenderingContext2D {
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error(message);
  return context;
}

function renderSquareCrop(sourceCanvas: HTMLCanvasElement): { squareCanvas: HTMLCanvasElement; renderRect: SocialAvatarRenderRect } {
  const squareSize = Math.min(sourceCanvas.width, sourceCanvas.height);
  const cropX = (sourceCanvas.width - squareSize) / 2;
  const cropY = (sourceCanvas.height - squareSize) / 2;
  const scale = SOCIAL_AVATAR_SIZE / squareSize;
  const renderRect = {
    x: -cropX * scale,
    y: -cropY * scale,
    width: sourceCanvas.width * scale,
    height: sourceCanvas.height * scale,
  };
  const squareCanvas = document.createElement('canvas');
  squareCanvas.width = SOCIAL_AVATAR_SIZE;
  squareCanvas.height = SOCIAL_AVATAR_SIZE;
  const context = getContext(squareCanvas, 'Canvas is unavailable; the square avatar preview could not be generated.');
  context.clearRect(0, 0, SOCIAL_AVATAR_SIZE, SOCIAL_AVATAR_SIZE);
  context.drawImage(sourceCanvas, renderRect.x, renderRect.y, renderRect.width, renderRect.height);
  return { squareCanvas, renderRect };
}

function renderContainedCircularAvatar(sourceCanvas: HTMLCanvasElement, renderRect: SocialAvatarRenderRect): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = SOCIAL_AVATAR_SIZE;
  canvas.height = SOCIAL_AVATAR_SIZE;
  const context = getContext(canvas, 'Canvas is unavailable; the circular avatar preview could not be generated.');
  context.clearRect(0, 0, SOCIAL_AVATAR_SIZE, SOCIAL_AVATAR_SIZE);
  context.save();
  context.beginPath();
  context.arc(
    SOCIAL_AVATAR_SIZE / 2,
    SOCIAL_AVATAR_SIZE / 2,
    SOCIAL_AVATAR_SIZE / 2,
    0,
    Math.PI * 2,
  );
  context.clip();
  context.drawImage(sourceCanvas, renderRect.x, renderRect.y, renderRect.width, renderRect.height);
  context.restore();
  return canvas;
}

export async function createSocialAvatarContactSheet(testingAsset: string, squareAvatar: string, circularAvatar: string, actualAvatar: string): Promise<string> {
  const [testingAssetImage, squareImage, avatarImage, actualImage] = await Promise.all([loadImage(testingAsset), loadImage(squareAvatar), loadImage(circularAvatar), loadImage(actualAvatar)]);
  const canvas = document.createElement('canvas'); canvas.width = 1280; canvas.height = 390;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable; the social avatar contact sheet could not be generated.');
  context.fillStyle = '#F7F4EE'; context.fillRect(0, 0, canvas.width, canvas.height);
  const panels = [
    { label: 'TESTING ASSET', image: testingAssetImage, x: 32, width: 280, size: 240 },
    { label: 'SQUARE AVATAR AREA', image: squareImage, x: 340, width: 280, size: 240 },
    { label: 'CIRCULAR AVATAR · 256PX', image: avatarImage, x: 648, width: 280, size: 240 },
    { label: 'ACTUAL SIZE · 64PX', image: actualImage, x: 956, width: 280, size: 240 },
  ];
  for (const panel of panels) {
    context.fillStyle = '#FFFFFF'; context.fillRect(panel.x, 54, panel.width, 286);
    context.strokeStyle = '#DCD5C9'; context.lineWidth = 1; context.strokeRect(panel.x, 54, panel.width, 286);
    context.fillStyle = '#18181B'; context.font = '600 14px Arial'; context.fillText(panel.label, panel.x, 28);
    const scale = Math.min(panel.size / panel.image.width, panel.size / panel.image.height);
    const width = panel.image.width * scale; const height = panel.image.height * scale;
    const imageX = panel.x + (panel.width - width) / 2; const imageY = 77 + (panel.size - height) / 2;
    if (panel.label.startsWith('CIRCULAR') || panel.label.startsWith('ACTUAL')) drawPreviewBackground(context, panel.x + 20, 74, 240);
    context.drawImage(panel.image, imageX, imageY, width, height);
    if (panel.label.startsWith('CIRCULAR') || panel.label.startsWith('ACTUAL')) {
      context.strokeStyle = '#D97706'; context.lineWidth = 2; drawCircleBoundary(context, panel.x + 20, 74, 240);
    }
    if (panel.label.startsWith('ACTUAL')) {
      context.fillStyle = '#71717A'; context.font = '12px Arial';
      context.fillText(`${SOCIAL_AVATAR_ACTUAL_SIZE} × ${SOCIAL_AVATAR_ACTUAL_SIZE} rendered at actual size`, panel.x, 363);
    }
  }
  return canvas.toDataURL('image/png');
}

export async function createSocialAvatarPreviews(assetUrl: string): Promise<{
  squareAvatar: string;
  avatar256: string;
  avatar64: string;
  geometry: SocialAvatarGeometry;
}> {
  const image = await loadImage(assetUrl);
  const naturalWidth = image.naturalWidth || image.width; const naturalHeight = image.naturalHeight || image.height;
  const workingScale = Math.min(1, 2048 / Math.max(naturalWidth, naturalHeight));
  const width = Math.max(1, Math.round(naturalWidth * workingScale)); const height = Math.max(1, Math.round(naturalHeight * workingScale));
  const sourceCanvas = document.createElement('canvas'); sourceCanvas.width = width; sourceCanvas.height = height;
  const sourceContext = getContext(sourceCanvas, 'Canvas is unavailable; the source avatar could not be inspected.');
  sourceContext.clearRect(0, 0, width, height); sourceContext.drawImage(image, 0, 0, width, height);
  const sourcePixels = sourceContext.getImageData(0, 0, width, height);
  const alpha = new Uint8ClampedArray(width * height);
  for (let index = 0; index < alpha.length; index += 1) alpha[index] = sourcePixels.data[index * 4 + 3];
  const foregroundBounds = calculateVisibleForegroundBounds(alpha, width, height);
  if (!foregroundBounds) throw new Error('No visible logo artwork was found in the testing asset.');
  const { squareCanvas, renderRect } = renderSquareCrop(sourceCanvas);

  const avatar256Canvas = renderContainedCircularAvatar(sourceCanvas, renderRect);
  // 64px is always a direct reduction of the already composed 256px avatar.
  const avatar64Canvas = document.createElement('canvas'); avatar64Canvas.width = SOCIAL_AVATAR_ACTUAL_SIZE; avatar64Canvas.height = SOCIAL_AVATAR_ACTUAL_SIZE;
  const avatar64Context = getContext(avatar64Canvas, 'Canvas is unavailable; the actual-size avatar could not be generated.');
  avatar64Context.clearRect(0, 0, SOCIAL_AVATAR_ACTUAL_SIZE, SOCIAL_AVATAR_ACTUAL_SIZE);
  avatar64Context.drawImage(avatar256Canvas, 0, 0, SOCIAL_AVATAR_SIZE, SOCIAL_AVATAR_SIZE, 0, 0, SOCIAL_AVATAR_ACTUAL_SIZE, SOCIAL_AVATAR_ACTUAL_SIZE);
  const hasTransparency = alpha.some((value) => value < 250);
  const geometry = calculateSocialAvatarGeometry(alpha, width, height, hasTransparency, renderRect);
  return { squareAvatar: squareCanvas.toDataURL('image/png'), avatar256: avatar256Canvas.toDataURL('image/png'), avatar64: avatar64Canvas.toDataURL('image/png'), geometry };
}
