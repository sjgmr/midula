import { useEffect, useMemo, useState } from "react";
import { buildWhatsAppUrl, FISH_COLLECTION, type FishItem } from "../data/farmData";
import { UI_COPY, type Lang } from "../data/translations";
import { CloseIcon, WaIcon } from "./Icons";

const SITE_URL = "https://midula-one.vercel.app/";

export function ProductDetailsModal({
  lang,
  fish,
  onAddToBag,
  onOrderForm,
  onClose,
}: {
  lang: Lang;
  fish: FishItem;
  onAddToBag: (fish: FishItem, qty: number) => void;
  onOrderForm: (fish: FishItem) => void;
  onClose: () => void;
}) {
  const t = UI_COPY[lang].catalogue;
  const [qty, setQty] = useState(1);

  const gallery = useMemo(() => {
    const sameCat = FISH_COLLECTION.filter(
      (i) => i.id !== fish.id && i.category === fish.category
    );
    const extras =
      sameCat.length >= 2
        ? sameCat.slice(0, 2)
        : FISH_COLLECTION.filter((i) => i.id !== fish.id).slice(0, 2);
    return [
      { src: fish.imageSrc, alt: fish.imageAlt },
      ...extras.map((e) => ({ src: e.imageSrc, alt: e.imageAlt })),
    ];
  }, [fish]);

  const [activeImg, setActiveImg] = useState(0);
  useEffect(() => {
    setActiveImg(0);
    setQty(1);
  }, [fish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const waUrl = buildWhatsAppUrl(
    `Hello Midhula Farm Hut, I am interested in ${fish.name} (${fish.category}) — Qty: ${qty}.\nProduct link: ${SITE_URL}#fish-${fish.id}\nPlease share live batch photos, price and delivery details.`
  );

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${fish.name} details`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-[24px] border border-line bg-[#121712] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-3.5 top-3.5 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-[#090B09]/85 text-[#F1F4EE] hover:border-volt hover:text-volt"
        >
          <CloseIcon className="h-4.5 w-4.5" />
        </button>

        <div className="p-3 pb-0 sm:p-4 sm:pb-0">
          <div className="relative overflow-hidden rounded-[16px]">
            <img
              src={gallery[activeImg]?.src ?? fish.imageSrc}
              alt={gallery[activeImg]?.alt ?? fish.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-line bg-[#090B09]/80 px-3 py-1 text-[11px] font-medium text-[#F1F4EE] backdrop-blur">
              {fish.category}
            </span>
          </div>
          <div className="mt-2.5 flex gap-2">
            {gallery.map((g, i) => (
              <button
                key={`${fish.id}-g-${i}`}
                type="button"
                onClick={() => setActiveImg(i)}
                className={`cursor-pointer overflow-hidden rounded-xl border transition ${
                  activeImg === i
                    ? "border-volt"
                    : "border-line opacity-65 hover:opacity-100"
                }`}
              >
                <img src={g.src} alt={g.alt} className="h-14 w-20 object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold text-[#F1F4EE] sm:text-3xl">
            {fish.name}
          </h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#A5ADA2]">
            {fish.shortDescription}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-line bg-[#191F19] p-3">
              <div className="text-[11px] text-[#788176]">Variety</div>
              <div className="mt-0.5 text-[13.5px] font-semibold text-[#F1F4EE]">
                {fish.category}
              </div>
            </div>
            <div className="rounded-xl border border-line bg-[#191F19] p-3">
              <div className="text-[11px] text-[#788176]">Price</div>
              <div className="mt-0.5 text-[13.5px] font-semibold text-[#F1F4EE]">
                {t.askPrice}
              </div>
            </div>
            <div className="col-span-2 rounded-xl border border-line bg-[#191F19] p-3 sm:col-span-1">
              <div className="text-[11px] text-[#788176]">Availability</div>
              <div className="mt-0.5 text-[13.5px] font-semibold text-volt">
                {t.confirmStatus}
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-line bg-[#191F19]/60 p-3.5">
            <div className="text-[11px] font-medium text-[#A5ADA2]">Care Information</div>
            <p className="mt-1 text-[13.5px] text-[#F1F4EE]">{fish.careNote}</p>
            <p className="mt-1 text-[12px] text-[#788176]">
              Representative visuals · Live batch photos and sizes are shared directly on WhatsApp.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center rounded-full border border-line bg-[#191F19]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="h-10 w-10 cursor-pointer text-[#F1F4EE] hover:text-volt"
              >
                −
              </button>
              <span className="min-w-[28px] text-center text-sm font-semibold text-[#F1F4EE]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="h-10 w-10 cursor-pointer text-[#F1F4EE] hover:text-volt"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onAddToBag(fish, qty);
                onClose();
              }}
              className="flex-1 cursor-pointer rounded-full bg-[#F1F4EE] px-5 py-2.5 text-[13.5px] font-bold text-[#090B09] hover:bg-volt"
            >
              {t.addToBag}
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-volt px-5 py-2.5 text-[13.5px] font-bold text-[#090B09] hover:brightness-110"
            >
              <WaIcon className="h-4 w-4" /> {t.enquire}
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderForm(fish);
              }}
              className="w-full cursor-pointer rounded-full border border-line py-2 text-[12.5px] text-[#A5ADA2] hover:border-volt hover:text-volt sm:w-auto sm:px-4"
            >
              Form ↓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
