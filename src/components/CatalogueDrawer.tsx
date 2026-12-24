import { useEffect, useMemo, useState } from "react";
import {
  buildWhatsAppUrl,
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "../data/farmData";
import { UI_COPY, type Lang } from "../data/translations";
import { CloseIcon, SearchIcon, WaIcon } from "./Icons";

const SITE_URL = "https://midula-one.vercel.app/";

type SortOption = "featured" | "az" | "za" | "recent";

export function CatalogueDrawer({
  lang,
  initialCategory,
  bagIds,
  onAddToBag,
  onSelectDetails,
  onClose,
}: {
  lang: Lang;
  initialCategory: FishCategory;
  bagIds: string[];
  onAddToBag: (fish: FishItem, qty: number) => void;
  onSelectDetails: (fish: FishItem) => void;
  onClose: () => void;
}) {
  const t = UI_COPY[lang].catalogue;
  const [cat, setCat] = useState<FishCategory>(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");

  useEffect(() => setCat(initialCategory), [initialCategory]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = FISH_COLLECTION.filter((f) => {
      if (cat !== "All" && f.category !== cat) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.shortDescription.toLowerCase().includes(q) ||
        f.careNote.toLowerCase().includes(q)
      );
    });

    if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") return [...list].sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "recent") return [...list].reverse();
    return list;
  }, [cat, query, sort]);

  return (
    <div
      className="fixed inset-0 z-[75] flex flex-col bg-[#090B09]/97 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      <div className="border-b border-line bg-[#090B09]/95 py-4">
        <div className="site-container flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-volt">
              {t.eyebrow}
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-bold text-[#F1F4EE]">{t.title}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#788176]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label="Search fish varieties"
                className="w-48 rounded-full border border-line bg-[#121712] py-2 pl-9 pr-4 text-[13px] text-[#F1F4EE] placeholder:text-[#788176] outline-none focus:border-volt sm:w-64"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Sort products"
              className="rounded-full border border-line bg-[#121712] px-3.5 py-2 text-[12.5px] text-[#F1F4EE] outline-none focus:border-volt"
            >
              <option value="featured">{t.sortFeatured}</option>
              <option value="az">{t.sortAZ}</option>
              <option value="za">{t.sortZA}</option>
              <option value="recent">{t.sortRecent}</option>
            </select>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close catalogue"
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-[#121712] text-[#F1F4EE] hover:border-volt hover:text-volt"
            >
              <CloseIcon className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        <div className="site-container no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto pb-1">
          {FISH_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-medium transition ${
                cat === c
                  ? "bg-[#F1F4EE] font-semibold text-[#090B09]"
                  : "border border-line bg-[#121712] text-[#A5ADA2] hover:border-volt/50 hover:text-[#F1F4EE]"
              }`}
            >
              {c === "All" ? t.allCategories : c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6">
        <div className="site-container">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-line bg-[#121712] p-12 text-center">
              <p className="font-display text-lg font-semibold text-[#F1F4EE]">{t.noResults}</p>
              <button
                type="button"
                onClick={() => {
                  setCat("All");
                  setQuery("");
                  setSort("featured");
                }}
                className="mt-4 cursor-pointer rounded-full bg-volt px-5 py-2 text-sm font-bold text-[#090B09]"
              >
                {t.reset}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {filtered.map((fish) => {
                const inBag = bagIds.includes(fish.id);
                const waUrl = buildWhatsAppUrl(
                  `Hello Midhula Farm Hut, I am interested in ${fish.name} (${fish.category}).\nProduct link: ${SITE_URL}#fish-${fish.id}\nPlease share live availability, price and delivery details.`
                );
                return (
                  <article
                    key={fish.id}
                    id={`fish-${fish.id}`}
                    className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-[#121712] transition hover:border-volt/40"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={fish.imageSrc}
                        alt={fish.imageAlt}
                        loading="lazy"
                        onClick={() => onSelectDetails(fish)}
                        className="aspect-[16/10] w-full cursor-pointer object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#090B09]/80 px-2.5 py-0.5 text-[10.5px] font-medium text-[#F1F4EE] backdrop-blur">
                        {fish.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-[17px] font-bold text-[#F1F4EE]">
                        {fish.name}
                      </h3>
                      <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-[#A5ADA2]">
                        {fish.shortDescription}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[11.5px]">
                        <span className="font-semibold text-[#F1F4EE]">{t.askPrice}</span>
                        <span className="text-volt">{t.confirmStatus}</span>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-volt py-2 text-[12.5px] font-bold text-[#090B09]"
                        >
                          <WaIcon className="h-3.5 w-3.5" /> {t.enquire}
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectDetails(fish)}
                          className="cursor-pointer rounded-full border border-line px-3 py-2 text-[12px] text-[#F1F4EE] hover:border-volt"
                        >
                          {t.viewDetails}
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToBag(fish, 1)}
                          aria-label={t.addToBag}
                          className={`cursor-pointer rounded-full px-3 py-2 text-[12px] font-bold ${
                            inBag
                              ? "bg-[#F1F4EE] text-[#090B09]"
                              : "border border-line text-[#F1F4EE] hover:border-volt"
                          }`}
                        >
                          {inBag ? "✓" : "+"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          <p className="mt-6 text-center text-[12px] text-[#788176]">{t.note}</p>
        </div>
      </div>
    </div>
  );
}
