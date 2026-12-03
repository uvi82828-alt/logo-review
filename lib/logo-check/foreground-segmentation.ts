/** Model-backed foreground segmentation. This is intentionally isolated from the
 * deterministic pixel heuristics so the fallback can be replaced independently. */

export interface SegmentationResult {
  pixels: Uint8ClampedArray;
  width: number;
  height: number;
  method: 'foreground_model';
}

function loadImage(source: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(source);
    const image = new Image();
    image.onload = () => { URL.revokeObjectURL(url); resolve(image); };
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Foreground model returned an invalid image.')); };
    image.src = url;
  });
}

/** Run the actual segmentation model and decode its transparent PNG output. */
export async function segmentForeground(file: File | Blob): Promise<SegmentationResult> {
  if (typeof window === 'undefined') throw new Error('Foreground segmentation is browser-only.');
  const { removeBackground } = await import('@imgly/background-removal');
  const output = await removeBackground(file, {
    model: 'isnet_fp16',
    output: { format: 'image/png' },
    // Keep model assets on the library CDN; do not silently fall back to local heuristics.
    publicPath: 'https://static.img.ly/background-removal-data/' ,
  });
  const image = await loadImage(output);
  const width = image.naturalWidth;
  const height = image.naturalHeight;
  if (!width || !height) throw new Error('Foreground model returned an empty mask.');
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not read the foreground model output.');
  context.clearRect(0, 0, width, height);
  context.drawImage(image, 0, 0);
  return { pixels: context.getImageData(0, 0, width, height).data, width, height, method: 'foreground_model' };
}