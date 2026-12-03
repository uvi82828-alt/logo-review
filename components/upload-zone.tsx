'use client';

import { useState, useCallback, useRef } from 'react';
import { Upload, FileImage, AlertCircle } from 'lucide-react';

interface UploadZoneProps {
  onUpload: (file: File) => void;
  isUploading?: boolean;
  previewSrc?: string | null;
  fileName?: string;
}

export function UploadZone({ onUpload, isUploading = false, previewSrc = null, fileName = '' }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): string | null => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/svg+xml'];
    const extension = file.name.split('.').pop()?.toLowerCase() || '';
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'svg'];
    // Some browsers, mobile file pickers, and drag/drop sources report SVG
    // (or even PNG/JPG) as application/octet-stream. The filename extension
    // is a valid fallback when the MIME is missing or unreliable.
    const hasSupportedFormat = allowedTypes.includes(file.type) || allowedExtensions.includes(extension);
    if (!hasSupportedFormat) {
      return 'Invalid file format. Please upload JPG, PNG, or SVG.';
    }
    if (file.size > 5 * 1024 * 1024) {
      return 'File size exceeds 5MB limit.';
    }
    return null;
  };

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      setError(null);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        const file = files[0];
        const validationError = validateFile(file);
        if (validationError) {
          setError(validationError);
        } else {
          onUpload(file);
        }
      }
    },
    [onUpload]
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
      } else {
        onUpload(file);
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        aria-busy={isUploading}
        className={`
          relative border-2 border-dashed rounded-lg text-center transition-all
          ${previewSrc ? 'aspect-square overflow-hidden p-0' : 'p-12'}
          ${isDragging ? 'border-solar-amber bg-whisper-gray' : 'border-steel-gray'}
          ${isUploading ? 'opacity-50 pointer-events-none' : 'hover:border-solar-amber'}
        `}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        {isUploading ? (
          <div className="space-y-4">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-solar-amber border-t-transparent" />
            <p className="text-sm font-medium text-muted-foreground">
              Preparing image preview...
            </p>
          </div>
        ) : (
          <>
            <button
              type="button"
              aria-label={previewSrc ? `Preview of ${fileName || 'uploaded logo'}. Choose another logo image.` : 'Choose a logo image'}
              disabled={isUploading}
              onClick={() => inputRef.current?.click()}
              className={previewSrc ? 'absolute inset-0 z-10 flex h-full w-full items-center justify-center overflow-hidden bg-white transition-colors hover:bg-solar-amber/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-wait' : 'mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-whisper-gray transition-colors hover:bg-solar-amber/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber focus-visible:ring-offset-2 disabled:cursor-wait'}
            >
              {previewSrc ? (
                <>
                  <img src={previewSrc} alt={`${fileName || 'Uploaded'} logo preview`} className="h-full w-full object-contain p-10 transition-transform hover:scale-[1.02]" />
                  <span className="absolute inset-x-5 bottom-5 truncate rounded-lg bg-graphite-ink/85 px-3 py-2 text-sm font-semibold text-white backdrop-blur">{fileName || 'Logo uploaded'} · Click to replace</span>
                </>
              ) : isDragging ? (
                <FileImage className="h-8 w-8 text-solar-amber" aria-hidden="true" />
              ) : (
                <Upload className="h-8 w-8 text-steel-gray" aria-hidden="true" />
              )}
            </button>
            {!previewSrc && <>
              <div className="space-y-2">
                <p className="text-lg font-medium text-foreground">
                  {isDragging ? 'Drop your logo here' : 'Drag & drop your logo here'}
                </p>
                <p className="text-sm text-muted-foreground">or click to select a file</p>
              </div>
              <label className="mt-4 inline-block">
                <input
                  ref={inputRef}
                  type="file"
                  className="absolute inset-0 z-30 h-full w-full cursor-pointer opacity-0"
                  accept=".jpg,.jpeg,.png,.svg"
                  onChange={handleFileSelect}
                  disabled={isUploading}
                />
                <span className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-md bg-solar-amber px-5 py-3 text-sm font-semibold text-white shadow transition-colors hover:bg-solar-amber/90">Choose a logo file</span>
              </label>
              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground"><span>Supported: JPG, PNG, SVG</span><span>•</span><span>Max size: 5MB</span></div>
            </>}
            {previewSrc && <input ref={inputRef} type="file" className="absolute inset-0 z-30 h-full w-full cursor-pointer opacity-0" accept=".jpg,.jpeg,.png,.svg" onChange={handleFileSelect} disabled={isUploading} />}
          </>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-alert-red/50 bg-alert-red/10 p-4 text-sm text-alert-red">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Confirmation text */}
      <p className="mt-6 text-center text-xs text-muted-foreground">
        By uploading this logo, you confirm that you have the right to use and share this image. 
        Your logo will be analyzed using AI technology. See our{' '}
        <a href="/privacy" className="underline hover:text-foreground">
          Privacy Policy
        </a>{' '}
        for details.
      </p>
    </div>
  );
}
