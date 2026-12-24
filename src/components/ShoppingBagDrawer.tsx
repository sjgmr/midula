import { useEffect, useMemo } from "react";
import { buildWhatsAppUrl, type FishItem } from "../data/farmData";
import { UI_COPY, type Lang } from "../data/translations";
import { BagIcon, CloseIcon, WaIcon } from "./Icons";

export interface BagItem {
  fish: FishItem;
  qty: number;
}

const SITE_URL = "https://midula-one.vercel.app/";

export function ShoppingBagDrawer({
  lang,
  items,
  onUpdateQty,
  onRemove,
  onClear,
  onClose,
}: {
  lang: Lang;
  items: BagItem[];
  onUpdateQty: (fishId: string, qty: number) => void;
  onRemove: (fishId: string) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const t = UI_COPY[lang].shoppingBag;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const totalCount = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);

  const checkoutUrl = useMemo(() => {
    const list = items
      .map(
        (item, i) =>
          `${i + 1}. ${item.fish.name} (${item.fish.category}) — Qty: ${item.qty}\n   Link: ${SITE_URL}#fish-${item.fish.id}`
      )
      .join("\n");
    return buildWhatsAppUrl(
      `Hello Midhula Farm Hut, I would like to enquire about these items from my Shopping Bag:\n\n${list}\n\nTotal items: ${totalCount}\nPlease share live availability, prices and courier charges.`
    );
  }, [items, totalCount]);

  return (
    <div
      className="fixed inset-0 z-[85] flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-line bg-[#121712] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <BagIcon className="h-5 w-5 text-volt" />
            <h2 className="font-display text-lg font-bold text-[#F1F4EE]">
              {t.title} ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-[#191F19] text-[#F1F4EE] hover:border-volt hover:text-volt"
          >
            <CloseIcon className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-[#191F19] text-[#788176]">
                <BagIcon className="h-6 w-6" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold text-[#F1F4EE]">{t.empty}</p>
              <p className="mt-1.5 max-w-xs text-[13.5px] leading-relaxed text-[#A5ADA2]">
                {t.emptySub}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 cursor-pointer rounded-full border border-line bg-[#191F19] px-6 py-2.5 text-[13.5px] font-semibold text-[#F1F4EE] hover:border-volt hover:text-volt"
              >
                {t.continue}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(({ fish, qty }) => (
                <div
                  key={fish.id}
                  className="flex gap-3.5 rounded-2xl border border-line bg-[#191F19] p-3"
                >
                  <img
                    src={fish.imageSrc}
                    alt={fish.imageAlt}
                    className="h-20 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-[14.5px] font-bold text-[#F1F4EE]">
                          {fish.name}
                        </h3>
                        <p className="text-[11.5px] text-[#A5ADA2]">{fish.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(fish.id)}
                        aria-label={`Remove ${fish.name}`}
                        className="cursor-pointer text-[#788176] hover:text-[#F1F4EE]"
                      >
                        <CloseIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-line bg-[#121712]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(fish.id, qty - 1)}
                          aria-label={`Decrease quantity of ${fish.name}`}
                          className="h-7 w-7 cursor-pointer text-sm text-[#F1F4EE] hover:text-volt"
                        >
                          −
                        </button>
                        <span className="min-w-[24px] text-center text-[12.5px] font-semibold text-[#F1F4EE]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(fish.id, qty + 1)}
                          aria-label={`Increase quantity of ${fish.name}`}
                          className="h-7 w-7 cursor-pointer text-sm text-[#F1F4EE] hover:text-volt"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-[11.5px] font-medium text-[#A5ADA2]">
                        {UI_COPY[lang].catalogue.askPrice}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line bg-[#191F19]/60 p-5">
            <p className="text-[12px] leading-relaxed text-[#A5ADA2]">{t.priceNote}</p>
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-volt py-3 text-[14px] font-bold text-[#090B09] transition hover:brightness-110"
            >
              <WaIcon className="h-4 w-4" /> {t.checkout}
            </a>
            <div className="mt-2.5 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer text-[12.5px] font-medium text-[#A5ADA2] hover:text-[#F1F4EE]"
              >
                {t.continue}
              </button>
              <button
                type="button"
                onClick={onClear}
                className="cursor-pointer text-[12.5px] font-medium text-[#788176] hover:text-[#F1F4EE]"
              >
                {t.clear}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
