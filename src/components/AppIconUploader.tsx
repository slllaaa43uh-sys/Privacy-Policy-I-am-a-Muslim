import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Upload, RotateCcw } from 'lucide-react';
import { APP_CONFIG } from '../lib/firebase';
import { TranslationSchema } from '../content/translations';

const STORAGE_KEY = 'ana_muslim_custom_icon_v1';
const MAX_BYTES = 2 * 1024 * 1024;

interface AppIconUploaderProps {
  t: TranslationSchema;
}

export function AppIconUploader({ t }: AppIconUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [customIcon, setCustomIcon] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && saved.startsWith('data:image/')) {
        setCustomIcon(saved);
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, []);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/') || file.size > MAX_BYTES) {
      setError(t.hero.iconError);
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        setCustomIcon(result);
        setImgFailed(false);
        try {
          localStorage.setItem(STORAGE_KEY, result);
        } catch {
          // Ignore quota exceeded
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setCustomIcon(null);
    setImgFailed(false);
    setError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const currentSrc = customIcon ?? APP_CONFIG.defaultIconUrl;

  return (
    <div className="flex flex-col items-start shrink-0">
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-[24px] overflow-hidden bg-[#0B3D29] border border-[#D4AF37]/40 shadow-[0_8px_24px_-8px_rgba(11,61,41,0.28)]">
        {!imgFailed ? (
          <img
            src={currentSrc}
            alt="Ana Muslim App Icon"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#0B3D29] text-[#D4AF37]">
            <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none" aria-hidden="true">
              <rect
                x="18"
                y="18"
                width="28"
                height="28"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <rect
                x="18"
                y="18"
                width="28"
                height="28"
                transform="rotate(45 32 32)"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path
                d="M36 24a9 9 0 1 0 0 16 7 7 0 1 1 0-16Z"
                fill="currentColor"
              />
            </svg>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        className="sr-only"
        aria-label={t.hero.uploadIcon}
      />

      <div className="mt-2.5 flex items-center gap-3 text-xs text-[#55665E]">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1 hover:text-[#0B3D29] transition-colors cursor-pointer whitespace-nowrap"
          title={t.hero.iconHint}
        >
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.hero.uploadIcon}</span>
        </button>

        {customIcon && (
          <>
            <span aria-hidden="true" className="text-[#D9E1DD]">
              ·
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 hover:text-[#0B3D29] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.hero.resetIcon}</span>
            </button>
          </>
        )}
      </div>

      {error && (
        <p className="mt-1.5 text-xs text-[#A61B2B] max-w-[180px]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
