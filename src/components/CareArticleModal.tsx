import { useEffect } from "react";
import type { CareGuide } from "../data/careGuides";
import { CloseIcon } from "./Icons";

export function CareArticleModal({
  guide,
  onClose,
}: {
  guide: CareGuide;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={guide.title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-line bg-[#121712] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute right-3.5 top-3.5 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-[#090B09]/85 text-[#F1F4EE] hover:border-volt hover:text-volt"
        >
          <CloseIcon className="h-4.5 w-4.5" />
        </button>

        <img
          src={guide.image}
          alt={guide.title}
          className="aspect-[16/9] w-full object-cover"
        />

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 text-[11.5px]">
            <span className="font-semibold uppercase tracking-wider text-volt">
              {guide.category}
            </span>
            <span className="text-[#788176]">· {guide.readTime}</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F1F4EE] sm:text-3xl">
            {guide.title}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#A5ADA2]">{guide.summary}</p>

          <ol className="mt-6 space-y-3">
            {guide.steps.map((step, i) => (
              <li
                key={step}
                className="flex gap-3 rounded-xl border border-line bg-[#191F19] p-3.5 text-[14px] leading-relaxed text-[#F1F4EE]/92"
              >
                <span className="font-semibold text-volt">0{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-xl border border-volt/25 bg-[#191F19]/60 p-4 text-[13.5px] text-[#F1F4EE]">
            <strong className="text-volt">Farm Tip:</strong> {guide.tip}
          </div>

          {guide.videoUrl && (
            <a
              href={guide.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-[13.5px] font-bold text-[#090B09]"
            >
              Watch Related YouTube Guide ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
