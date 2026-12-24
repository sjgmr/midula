import { useEffect } from "react";
import { CloseIcon } from "./Icons";

export interface GalleryPhoto {
  src: string;
  title: string;
  tag: string;
  url: string;
}

export function LightboxModal({
  photos,
  index,
  onChange,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % photos.length);
      if (e.key === "ArrowLeft") onChange((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, photos.length, onChange, onClose]);

  const current = photos[index];

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute -top-11 right-0 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-[#191F19] text-[#F1F4EE] hover:border-volt hover:text-volt"
        >
          <CloseIcon className="h-4.5 w-4.5" />
        </button>

        <div className="overflow-hidden rounded-[22px] border border-line bg-[#121712]">
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[70svh] w-full object-cover"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-wider text-volt">
                {current.tag} · {index + 1} / {photos.length}
              </span>
              <h3 className="font-display text-lg font-bold text-[#F1F4EE]">{current.title}</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onChange((index - 1 + photos.length) % photos.length)}
                className="cursor-pointer rounded-full border border-line px-3.5 py-1.5 text-sm text-[#F1F4EE] hover:border-volt hover:text-volt"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => onChange((index + 1) % photos.length)}
                className="cursor-pointer rounded-full border border-line px-3.5 py-1.5 text-sm text-[#F1F4EE] hover:border-volt hover:text-volt"
              >
                Next →
              </button>
              <a
                href={current.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-volt px-4 py-1.5 text-xs font-bold text-[#090B09]"
              >
                Open Source ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
