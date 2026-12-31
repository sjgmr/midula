import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BRAND,
  FISH_CATEGORIES,
  FISH_COLLECTION,
  DELIVERY_STEPS,
  YOUTUBE_GUIDES,
  COMMUNITY_HIGHLIGHTS,
  buildWhatsAppUrl,
  type FishCategory,
  type FishItem,
} from "./data/farmData";

const SITE_URL = "https://midula-one.vercel.app/";
const STORY_IMG =
  "https://images.pexels.com/photos/38852348/pexels-photo-38852348.jpeg?auto=compress&cs=tinysrgb&w=1200";
const HERO_VIDEO_SRC = "./hero-video.mp4";
const HERO_POSTER_SRC = "./hero-poster.jpg";
const LOGO_SRC = "./logo-160.jpg";
const DEFAULT_WA = buildWhatsAppUrl(
  "Hello Midhula Farm Hut, I would like to enquire about current ornamental fish availability, prices and delivery details."
);

const buildProductUrl = (fishId: string) => `${SITE_URL}#fish-${fishId}`;

const buildProductWaUrl = (fish: FishItem) =>
  buildWhatsAppUrl(
    `Hello Midhula Farm Hut, I am interested in ${fish.name} (${fish.category}).\nProduct link: ${buildProductUrl(fish.id)}\nCould you please share live batch photos, price and delivery details?`
  );

const PAGES = [
  { id: "page-01", num: "01", label: "Hero" },
  { id: "page-02", num: "02", label: "Varieties" },
  { id: "page-03", num: "03", label: "Featured" },
  { id: "page-04", num: "04", label: "Why Us" },
  { id: "page-05", num: "05", label: "Our Farm" },
  { id: "page-06", num: "06", label: "Gallery" },
  { id: "page-07", num: "07", label: "Order" },
  { id: "page-08", num: "08", label: "Reviews" },
  { id: "page-09", num: "09", label: "Contact" },
  { id: "page-10", num: "10", label: "Closing" },
] as const;

const TOP_NAV: [string, string][] = [
  ["Varieties", "page-02"],
  ["Featured", "page-03"],
  ["Our Farm", "page-05"],
  ["Gallery", "page-06"],
  ["Order", "page-07"],
  ["Contact", "page-09"],
];

/* ---------- primitives ---------- */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const WaIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" />
    <path d="M9 9.5c.5 2.5 3 5 5.5 5.5l1-1.5 2 1c-.5 1.5-1.5 2-3 1.5-3-1-6-4-7-7-.5-1.5 0-2.5 1.5-3l1 2L9 9.5Z" />
  </svg>
);

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-volt">
      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-volt align-middle" />
      {children}
    </p>
  );
}

function scrollToPage(pageId: string) {
  const el = document.getElementById(pageId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- hero background video (poster-first, plays only when visible) ---------- */

function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;
    // Respect reduced-motion and data-saver: keep the static poster only.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    let visible = false;
    const play = () => {
      if (!video.src) video.src = HERO_VIDEO_SRC;
      video.play().catch(() => undefined);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) play();
        else video.pause();
      },
      { threshold: 0.02 }
    );
    io.observe(wrap);
    const onVisibility = () => {
      if (document.hidden) video.pause();
      else if (visible) play();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <video
        ref={videoRef}
        poster={HERO_POSTER_SRC}
        loop
        muted
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        className="hero-video-frame h-full w-full object-cover object-center"
      />
    </div>
  );
}

/* ---------- fixed header ---------- */

function Navbar({
  activeId,
  enquiryCount,
  onOpenCatalogue,
}: {
  activeId: string;
  enquiryCount: number;
  onOpenCatalogue: (cat?: FishCategory) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-[#090B09]/72 backdrop-blur-xl">
      <div className="site-container flex h-16 items-center justify-between">
        <button
          type="button"
          onClick={() => scrollToPage("page-01")}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 text-left"
        >
          <img
            src={LOGO_SRC}
            alt="Midhula Farm Hut logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover ring-1 ring-volt/40"
          />
          <div className="flex flex-col">
            <span className="font-display text-[15.5px] font-bold leading-none text-[#E8EEE5]">
              Midhula Farm Hut
            </span>
            <span className="mt-0.5 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-volt/90 sm:block">
              Ornamental Fish &amp; Live Feeds
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {TOP_NAV.map(([label, id]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToPage(id)}
              className={`cursor-pointer whitespace-nowrap text-[13px] font-medium transition ${
                activeId === id ? "text-volt" : "text-[#A0AA9C] hover:text-[#E8EEE5]"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => onOpenCatalogue("All")}
            className="relative cursor-pointer rounded-full border border-line bg-[#151A15]/80 px-4 py-2 text-[12.5px] font-semibold text-[#E8EEE5] transition hover:border-volt/60 hover:text-volt"
          >
            Catalogue
            {enquiryCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-volt text-[10.5px] font-bold text-[#090B09]">
                {enquiryCount}
              </span>
            )}
          </button>
          <a
            href={DEFAULT_WA}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-volt px-4.5 py-2 text-[13px] font-bold text-[#090B09] transition hover:brightness-110"
          >
            <WaIcon className="h-3.5 w-3.5" /> WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-[#151A15]/80 text-[#E8EEE5] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="mx-4 mb-3 rounded-2xl border border-line bg-[#151A15]/96 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {PAGES.slice(0, 9).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setOpen(false);
                  scrollToPage(p.id);
                }}
                className={`rounded-xl px-3 py-2 text-left text-[13.5px] font-medium transition ${
                  activeId === p.id
                    ? "bg-volt/15 text-volt"
                    : "text-[#E8EEE5]/85 hover:bg-white/5"
                }`}
              >
                <span className="mr-2 font-mono text-[10px] text-volt">{p.num}</span>
                {p.label}
              </button>
            ))}
          </div>
          <div className="mt-2.5 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenCatalogue("All");
              }}
              className="flex-1 rounded-full border border-line bg-[#1C231C] py-2.5 text-[13px] font-semibold text-[#E8EEE5]"
            >
              Full Catalogue {enquiryCount > 0 ? `(${enquiryCount})` : ""}
            </button>
            <a
              href={DEFAULT_WA}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-volt py-2.5 text-[13px] font-bold text-[#090B09]"
            >
              <WaIcon className="h-3.5 w-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- vertical right-side page indicator ---------- */

function PageIndicator({ activeIndex }: { activeIndex: number }) {
  return (
    <aside
      aria-label="Page navigation indicator"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 md:flex xl:right-5"
    >
      <div className="rounded-full border border-line bg-[#090B09]/75 px-2.5 py-1 font-mono text-[10px] text-volt backdrop-blur-md">
        {PAGES[activeIndex].num} / {PAGES.length}
      </div>
      <div className="flex flex-col items-end gap-2 rounded-full border border-line bg-[#090B09]/65 px-2 py-2.5 backdrop-blur-md">
        {PAGES.map((page, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={page.id}
              type="button"
              onClick={() => scrollToPage(page.id)}
              aria-label={`Go to page ${page.num}: ${page.label}`}
              aria-current={isActive ? "step" : undefined}
              className="group flex cursor-pointer items-center gap-2"
            >
              <span
                className={`hidden font-mono text-[9.5px] uppercase tracking-wider transition xl:inline ${
                  isActive
                    ? "text-volt opacity-100"
                    : "text-[#A0AA9C] opacity-0 group-hover:opacity-100"
                }`}
              >
                {page.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-5 w-1.5 bg-volt"
                    : "h-1.5 w-1.5 bg-[#A0AA9C]/45 group-hover:bg-[#E8EEE5]"
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}

/* ---------- overlays: product details, catalogue drawer, gallery lightbox ---------- */

function ProductDetailsModal({
  fish,
  inList,
  onClose,
  onToggleList,
  onOrderForm,
}: {
  fish: FishItem;
  inList: boolean;
  onClose: () => void;
  onToggleList: () => void;
  onOrderForm: (fish: FishItem) => void;
}) {
  const galleryPhotos = useMemo(() => {
    const related = FISH_COLLECTION.filter(
      (item) => item.id !== fish.id && item.category === fish.category
    );
    const extras =
      related.length >= 2
        ? related.slice(0, 2)
        : FISH_COLLECTION.filter((item) => item.id !== fish.id).slice(0, 2);
    return [
      { src: fish.imageSrc, alt: fish.imageAlt, label: fish.name },
      ...extras.map((e) => ({ src: e.imageSrc, alt: e.imageAlt, label: e.name })),
    ];
  }, [fish]);

  const [activeImg, setActiveImg] = useState(0);
  useEffect(() => setActiveImg(0), [fish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${fish.name} details`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-[24px] border border-line bg-[#151A15] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3.5 top-3.5 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-[#090B09]/80 text-[#E8EEE5] hover:border-volt hover:text-volt"
        >
          ✕
        </button>

        <div className="p-3 pb-0 sm:p-4 sm:pb-0">
          <div className="relative overflow-hidden rounded-[16px]">
            <img
              src={galleryPhotos[activeImg]?.src ?? fish.imageSrc}
              alt={galleryPhotos[activeImg]?.alt ?? fish.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-line bg-[#090B09]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-volt backdrop-blur">
              {fish.category}
            </span>
          </div>
          <div className="mt-2.5 flex gap-2">
            {galleryPhotos.map((photo, idx) => (
              <button
                key={`${fish.id}-t-${idx}`}
                type="button"
                onClick={() => setActiveImg(idx)}
                className={`cursor-pointer overflow-hidden rounded-xl border transition ${
                  activeImg === idx
                    ? "border-volt ring-1 ring-volt"
                    : "border-line opacity-65 hover:opacity-100"
                }`}
              >
                <img src={photo.src} alt={photo.alt} className="h-14 w-20 object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold text-[#E8EEE5] sm:text-3xl">
            {fish.name}
          </h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#A0AA9C]">
            {fish.shortDescription}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-line bg-[#1C231C] p-3">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-volt">
                Variety
              </div>
              <div className="mt-1 text-[13px] font-medium text-[#E8EEE5]">{fish.category}</div>
            </div>
            <div className="rounded-xl border border-line bg-[#1C231C] p-3">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-volt">
                Price
              </div>
              <div className="mt-1 text-[13px] font-semibold text-[#E8EEE5]">Ask for Price</div>
            </div>
            <div className="rounded-xl border border-line bg-[#1C231C] p-3">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-volt">
                Batch Size
              </div>
              <div className="mt-1 text-[13px] text-[#A0AA9C]">Via WhatsApp</div>
            </div>
            <div className="rounded-xl border border-line bg-[#1C231C] p-3">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-volt">
                Availability
              </div>
              <div className="mt-1 text-[13px] text-volt">Confirm stock</div>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-line bg-[#1C231C]/70 p-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-volt">
              Care Information
            </div>
            <p className="mt-1 text-[13.5px] text-[#E8EEE5]/90">{fish.careNote}</p>
            <p className="mt-1 text-[12px] text-[#A0AA9C]">
              Representative visuals · Live batch photos shared directly before confirmation.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={buildProductWaUrl(fish)}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-volt px-5 py-3 text-[14px] font-bold text-[#090B09] hover:brightness-110"
            >
              <WaIcon className="h-4 w-4" /> Enquire on WhatsApp
            </a>
            <button
              type="button"
              onClick={onToggleList}
              className={`cursor-pointer rounded-full px-5 py-3 text-[14px] font-semibold transition ${
                inList
                  ? "bg-[#E8EEE5] text-[#090B09]"
                  : "border border-line text-[#E8EEE5] hover:border-volt hover:text-volt"
              }`}
            >
              {inList ? "✓ In Bag" : "+ Add to Bag"}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderForm(fish);
              }}
              className="w-full cursor-pointer rounded-full border border-line py-2.5 text-[13.5px] font-medium text-[#A0AA9C] hover:border-volt hover:text-volt sm:w-auto sm:px-5"
            >
              Order Form ↓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CatalogueDrawer({
  initialCategory,
  enquiry,
  onToggleEnquiry,
  onSelectDetails,
  onClose,
}: {
  initialCategory: FishCategory;
  enquiry: FishItem[];
  onToggleEnquiry: (f: FishItem) => void;
  onSelectDetails: (f: FishItem) => void;
  onClose: () => void;
}) {
  const [cat, setCat] = useState<FishCategory>(initialCategory);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setCat(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FISH_COLLECTION.filter((f) => {
      if (cat !== "All" && f.category !== cat) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-[#090B09]/96 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Complete Fish Catalogue"
    >
      <div className="border-b border-line bg-[#090B09]/90 py-4">
        <div className="site-container flex flex-wrap items-center justify-between gap-3">
          <div>
            <Kicker>Complete Catalogue</Kicker>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#E8EEE5]">
              All {FISH_COLLECTION.length} Varieties &amp; Live Feeds
            </h2>
          </div>
          <div className="flex items-center gap-2.5">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search fish or feed..."
              aria-label="Search catalogue"
              className="w-48 rounded-full border border-line bg-[#151A15] px-4 py-2 text-[13px] text-[#E8EEE5] placeholder:text-[#A0AA9C]/60 outline-none focus:border-volt sm:w-64"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close catalogue"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-[#151A15] text-[#E8EEE5] hover:border-volt hover:text-volt"
            >
              ✕
            </button>
          </div>
        </div>
        <div className="site-container no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          {FISH_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-medium transition ${
                cat === c
                  ? "bg-volt font-bold text-[#090B09]"
                  : "border border-line bg-[#151A15] text-[#A0AA9C] hover:border-volt/50 hover:text-[#E8EEE5]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6">
        <div className="site-container">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-line bg-[#151A15] p-10 text-center">
              <p className="font-display text-lg font-bold text-[#E8EEE5]">No varieties found</p>
              <button
                type="button"
                onClick={() => {
                  setCat("All");
                  setQuery("");
                }}
                className="mt-4 cursor-pointer rounded-full bg-volt px-5 py-2 text-sm font-bold text-[#090B09]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {filtered.map((fish) => {
                const inList = enquiry.some((e) => e.id === fish.id);
                return (
                  <article
                    key={fish.id}
                    id={`fish-${fish.id}`}
                    className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-[#151A15] transition hover:border-volt/45"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={fish.imageSrc}
                        alt={fish.imageAlt}
                        loading="lazy" decoding="async"
                        className="aspect-[16/10] w-full cursor-pointer object-cover"
                        onClick={() => onSelectDetails(fish)}
                      />
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#090B09]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-volt backdrop-blur">
                        {fish.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-[17px] font-bold text-[#E8EEE5]">
                        {fish.name}
                      </h3>
                      <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-[#A0AA9C]">
                        {fish.shortDescription}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-[11.5px]">
                        <span className="font-semibold text-[#E8EEE5]">Ask for Price</span>
                        <span className="font-mono text-[10px] text-volt">Confirm on WhatsApp</span>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <a
                          href={buildProductWaUrl(fish)}
                          target="_blank"
                          rel="noreferrer"
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-volt py-2 text-[12.5px] font-bold text-[#090B09]"
                        >
                          <WaIcon className="h-3.5 w-3.5" /> Enquire
                        </a>
                        <button
                          type="button"
                          onClick={() => onToggleEnquiry(fish)}
                          className={`cursor-pointer rounded-full px-3.5 py-2 text-[12.5px] font-semibold ${
                            inList
                              ? "bg-[#E8EEE5] text-[#090B09]"
                              : "border border-line text-[#E8EEE5] hover:border-volt"
                          }`}
                        >
                          {inList ? "✓" : "+ Bag"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface GalleryPhoto {
  src: string;
  title: string;
  tag: string;
  url: string;
}

function LightboxModal({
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
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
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
          className="absolute -top-12 right-0 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-[#151A15] text-[#E8EEE5] hover:border-volt hover:text-volt"
        >
          ✕
        </button>
        <div className="overflow-hidden rounded-[22px] border border-line bg-[#151A15]">
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[70svh] w-full object-cover"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-volt">
                {current.tag} · {index + 1}/{photos.length}
              </span>
              <h3 className="font-display text-lg font-bold text-[#E8EEE5]">{current.title}</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onChange((index - 1 + photos.length) % photos.length)}
                className="cursor-pointer rounded-full border border-line px-3.5 py-1.5 text-sm text-[#E8EEE5] hover:border-volt hover:text-volt"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => onChange((index + 1) % photos.length)}
                className="cursor-pointer rounded-full border border-line px-3.5 py-1.5 text-sm text-[#E8EEE5] hover:border-volt hover:text-volt"
              >
                Next →
              </button>
              <a
                href={current.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-volt px-4 py-1.5 text-xs font-bold text-[#090B09]"
              >
                Watch / View ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 10 full-screen pages ---------- */

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [enquiry, setEnquiry] = useState<FishItem[]>([]);
  const [detailsFish, setDetailsFish] = useState<FishItem | null>(null);
  const [catalogueCat, setCatalogueCat] = useState<FishCategory | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [selectedFormFish, setSelectedFormFish] = useState<FishItem | null>(FISH_COLLECTION[0]);

  // Track visible full-screen page
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) {
          const idx = PAGES.findIndex((p) => p.id === best.target.id);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { root, threshold: [0.25, 0.5, 0.75] }
    );
    PAGES.forEach((p) => {
      const el = document.getElementById(p.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Subtle keyboard arrow / PageUp / PageDown presentation navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (detailsFish || catalogueCat !== null || lightboxIdx !== null) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        if (activeIndex < PAGES.length - 1) {
          e.preventDefault();
          scrollToPage(PAGES[activeIndex + 1].id);
        }
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        if (activeIndex > 0) {
          e.preventDefault();
          scrollToPage(PAGES[activeIndex - 1].id);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, detailsFish, catalogueCat, lightboxIdx]);

  const toggleEnquiry = (f: FishItem) =>
    setEnquiry((prev) =>
      prev.some((e) => e.id === f.id) ? prev.filter((e) => e.id !== f.id) : [...prev, f]
    );

  const handleOrderForm = (fish: FishItem) => {
    setSelectedFormFish(fish);
    scrollToPage("page-09");
  };

  const bagUrl = useMemo(() => {
    const lines = enquiry.map((f, i) => `${i + 1}. ${f.name} — ${buildProductUrl(f.id)}`).join("\n");
    return buildWhatsAppUrl(
      `Hello Midhula Farm Hut, I am interested in:\n${lines}\n\nPlease share live batch photos, prices and delivery details.`
    );
  }, [enquiry]);

  const varietyShowcase: { label: string; cat: FishCategory; img: string }[] = [
    { label: "Guppies", cat: "Guppies", img: FISH_COLLECTION[0].imageSrc },
    { label: "Bettas", cat: "Bettas & Zebras", img: FISH_COLLECTION[10].imageSrc },
    { label: "Platies", cat: "Platies", img: FISH_COLLECTION[1].imageSrc },
    { label: "Cichlids", cat: "Cichlids", img: FISH_COLLECTION[2].imageSrc },
    { label: "Swordtails", cat: "Swordtails", img: FISH_COLLECTION[3].imageSrc },
    { label: "Shrimp", cat: "Shrimp", img: FISH_COLLECTION[4].imageSrc },
    { label: "Koi Carp", cat: "Monster & Edible Fish", img: FISH_COLLECTION[5].imageSrc },
    { label: "Monster Fish", cat: "Monster & Edible Fish", img: FISH_COLLECTION[5].imageSrc },
    { label: "Live Feeds", cat: "Live Food & Feeds", img: FISH_COLLECTION[7].imageSrc },
  ];

  const featuredFish = useMemo(
    () =>
      ["fancy-guppies", "polar-blue-cichlids", "betta-fish", "freshwater-shrimp-crayfish"]
        .map((id) => FISH_COLLECTION.find((f) => f.id === id))
        .filter((f): f is FishItem => Boolean(f)),
    []
  );

  const galleryPhotos: GalleryPhoto[] = useMemo(
    () =>
      YOUTUBE_GUIDES.map((g) => ({
        src: `https://img.youtube.com/vi/${g.videoId}/hqdefault.jpg`,
        title: g.title,
        tag: g.topic,
        url: g.url,
      })),
    []
  );

  const strengths = [
    {
      title: "Farm-raised fish",
      desc: "Ornamental and edible fish bred in Thrissur outdoor and tank setups.",
    },
    {
      title: "Careful handling",
      desc: "Healthy batches selected and checked before packing.",
    },
    {
      title: "Quality-focused packaging",
      desc: "Live fish packed with oxygen for safe transit.",
    },
    {
      title: "Customer support",
      desc: "Direct WhatsApp photos, care guidance and batch updates.",
    },
    {
      title: "Shipping arrangements",
      desc: "Kerala & All-India courier dispatch confirmed to your pin code.",
    },
  ];

  return (
    <div className="h-[100svh] overflow-hidden bg-[#090B09] text-[#E8EEE5]">
      <Navbar
        activeId={PAGES[activeIndex].id}
        enquiryCount={enquiry.length}
        onOpenCatalogue={(cat = "All") => setCatalogueCat(cat)}
      />
      <PageIndicator activeIndex={activeIndex} />

      <div ref={containerRef} className="snap-container">
        {/* PAGE 01 – CINEMATIC HERO */}
        <section id="page-01" className="snap-page bg-[#090B09]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <HeroVideo />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B09]/92 via-[#090B09]/38 to-[#090B09]/45" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090B09]/55 via-[#090B09]/10 to-transparent" />
          </div>

          <div className="site-container relative z-10 flex flex-1 flex-col justify-end pb-12 pt-28 sm:pb-16 lg:justify-center lg:pb-20 lg:pt-16">
            <div className="max-w-2xl lg:max-w-[34rem]">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-volt">
                  Midhula Farm Hut · Ornamental Fish &amp; Live Feeds
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="hero-text-shadow mt-4 font-display text-[clamp(2.5rem,6vw,5.1rem)] font-bold leading-[0.98] tracking-tight text-[#E8EEE5]">
                  Living colour.
                  <br />
                  <span className="text-volt">Raised with care.</span>
                </h1>
              </Reveal>
              <Reveal delay={150}>
                <p className="hero-text-shadow mt-6 max-w-lg text-[clamp(0.98rem,1.35vw,1.13rem)] leading-relaxed text-[#E8EEE5]/88">
                  Farm-bred bettas, guppies, platies, shrimps and live feeds — lovingly raised
                  in Thrissur and sent oxygen-packed to aquariums across India.
                </p>
              </Reveal>
              <Reveal delay={220}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToPage("page-02")}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-volt px-7 py-3.5 text-[14.5px] font-bold text-[#090B09] transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    Explore Varieties <Arrow className="h-4 w-4" />
                  </button>
                  <a
                    href={DEFAULT_WA}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#090B09]/45 px-7 py-3.5 text-[14.5px] font-semibold text-[#E8EEE5] backdrop-blur-md transition hover:border-volt hover:text-volt"
                  >
                    <WaIcon className="h-4 w-4" /> Ask on WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>

            <button
              type="button"
              onClick={() => scrollToPage("page-02")}
              className="mt-12 flex w-fit cursor-pointer items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#A0AA9C] hover:text-volt"
              aria-label="Scroll to fish varieties"
            >
              <span className="h-px w-10 bg-volt/60" aria-hidden="true" />
              <span>Scroll to explore</span>
              <span className="scroll-cue" aria-hidden="true">↓</span>
            </button>
          </div>
        </section>

        {/* PAGE 02 – FISH VARIETIES */}
        <section id="page-02" className="snap-page bg-[#151A15] py-20">
          <div className="site-container">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Kicker>02 · Fish Varieties</Kicker>
                <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold tracking-tight text-[#E8EEE5]">
                  Curated for every aquarium
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCatalogueCat("All")}
                className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-[13.5px] font-bold text-[#090B09] transition hover:brightness-110"
              >
                View All Varieties <Arrow className="h-4 w-4" />
              </button>
            </Reveal>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-5">
              {varietyShowcase.map((v, i) => (
                <Reveal key={v.label} delay={(i % 5) * 45}>
                  <button
                    type="button"
                    onClick={() => setCatalogueCat(v.cat)}
                    className="group relative block w-full cursor-pointer overflow-hidden rounded-[20px] border border-line bg-[#1C231C] text-left transition hover:border-volt/50"
                  >
                    <img
                      src={v.img}
                      alt={v.label}
                      loading="lazy" decoding="async"
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090B09]/90 via-[#090B09]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3.5">
                      <span className="font-display text-[15px] font-bold text-[#E8EEE5] sm:text-[17px]">
                        {v.label}
                      </span>
                      <span className="font-mono text-[10px] text-volt">↗</span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 03 – FEATURED COLLECTION */}
        <section id="page-03" className="snap-page bg-[#090B09] py-20">
          <div className="site-container">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Kicker>03 · Featured Collection</Kicker>
                <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold tracking-tight text-[#E8EEE5]">
                  Highlighted farm stock
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCatalogueCat("All")}
                className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-line bg-[#151A15] px-5 py-2.5 text-[13.5px] font-semibold text-[#E8EEE5] transition hover:border-volt hover:text-volt"
              >
                Open Full Catalogue ({FISH_COLLECTION.length})
              </button>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredFish.map((fish, i) => {
                const inList = enquiry.some((e) => e.id === fish.id);
                return (
                  <Reveal key={fish.id} delay={i * 65}>
                    <article
                      id={`fish-${fish.id}`}
                      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-[#1C231C] transition hover:-translate-y-1 hover:border-volt/45"
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={fish.imageSrc}
                          alt={fish.imageAlt}
                          loading="lazy" decoding="async"
                          onClick={() => setDetailsFish(fish)}
                          className="aspect-[4/3] w-full cursor-pointer object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#090B09]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-volt backdrop-blur">
                          {fish.category}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-4.5">
                        <h3 className="font-display text-[17.5px] font-bold text-[#E8EEE5]">
                          {fish.name}
                        </h3>
                        <div className="mt-2 flex items-center justify-between text-[11.5px]">
                          <span className="font-semibold text-[#E8EEE5]">Ask for Price</span>
                          <span className="font-mono text-[10px] text-volt">Confirm stock</span>
                        </div>
                        <div className="mt-auto flex gap-2 pt-4">
                          <a
                            href={buildProductWaUrl(fish)}
                            target="_blank"
                            rel="noreferrer"
                            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-volt py-2 text-[12.5px] font-bold text-[#090B09]"
                          >
                            <WaIcon className="h-3.5 w-3.5" /> Enquire
                          </a>
                          <button
                            type="button"
                            onClick={() => setDetailsFish(fish)}
                            className="cursor-pointer rounded-full border border-line px-3 py-2 text-[12px] font-medium text-[#E8EEE5] hover:border-volt hover:text-volt"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleEnquiry(fish)}
                            aria-label={inList ? "Remove from bag" : "Add to bag"}
                            className={`cursor-pointer rounded-full px-3 py-2 text-[12px] font-bold ${
                              inList
                                ? "bg-[#E8EEE5] text-[#090B09]"
                                : "border border-line text-[#E8EEE5] hover:border-volt"
                            }`}
                          >
                            {inList ? "✓" : "+"}
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* PAGE 04 – WHY CHOOSE US */}
        <section id="page-04" className="snap-page bg-[#151A15] py-20">
          <div className="site-container">
            <Reveal>
              <Kicker>04 · Why Choose Us</Kicker>
              <h2 className="mt-2 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.04] tracking-tight text-[#E8EEE5]">
                Built on honest breeding and direct care
              </h2>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {strengths.map((s, i) => (
                <Reveal key={s.title} delay={i * 60}>
                  <div className="flex h-full flex-col rounded-[22px] border border-line bg-[#1C231C] p-6 transition hover:-translate-y-1 hover:border-volt/45">
                    <span className="font-mono text-[11px] font-bold text-volt">
                      0{i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-[18px] font-bold text-[#E8EEE5]">
                      {s.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[#A0AA9C]">
                      {s.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 05 – OUR FARM */}
        <section id="page-05" className="snap-page bg-[#090B09] py-20">
          <div className="site-container">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <Reveal>
                <div className="relative overflow-hidden rounded-[26px] border border-line">
                  <img
                    src={STORY_IMG}
                    alt="Midhula Farm Hut planted breeding aquarium"
                    loading="lazy" decoding="async"
                    className="aspect-[16/12] w-full object-cover"
                  />
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <Kicker>05 · Our Farm</Kicker>
                  <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.04] tracking-tight text-[#E8EEE5]">
                    Named with love in honor of Midhula.
                  </h2>
                </Reveal>
                <Reveal delay={90}>
                  <blockquote className="mt-6 border-l-2 border-volt pl-5 font-display text-[clamp(1.05rem,1.8vw,1.35rem)] leading-relaxed text-[#E8EEE5]/90">
                    “{BRAND.storyQuote}”
                  </blockquote>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-[#A0AA9C]">
                    Raised across outdoor ponds and indoor tanks in {BRAND.shortLocation} — sharing
                    daily farm updates, breeding knowledge and live feeds directly with aquarium
                    hobbyists.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={BRAND.storyQuoteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-volt px-5 py-2.5 text-[13.5px] font-bold text-[#090B09]"
                    >
                      Read Origin Post ↗
                    </a>
                    <a
                      href={BRAND.founderInstagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-line px-5 py-2.5 text-[13.5px] font-semibold text-[#E8EEE5] hover:border-volt hover:text-volt"
                    >
                      Founder {BRAND.founderHandle}
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 06 – FARM GALLERY */}
        <section id="page-06" className="snap-page bg-[#151A15] py-20">
          <div className="site-container">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Kicker>06 · Farm Gallery</Kicker>
                <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold tracking-tight text-[#E8EEE5]">
                  Inside our tanks &amp; guides
                </h2>
              </div>
              <a
                href={BRAND.social.youtube.url}
                target="_blank"
                rel="noreferrer"
                className="w-fit rounded-full border border-line bg-[#1C231C] px-5 py-2.5 text-[13px] font-semibold text-[#E8EEE5] hover:border-volt hover:text-volt"
              >
                YouTube · 729 Videos ↗
              </a>
            </Reveal>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
              {galleryPhotos.map((photo, idx) => (
                <Reveal key={photo.title} delay={(idx % 3) * 60}>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group relative block w-full cursor-pointer overflow-hidden rounded-[18px] border border-line bg-[#1C231C] text-left"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy" decoding="async"
                      className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090B09]/85 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3">
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-volt">
                        {photo.tag}
                      </span>
                      <p className="line-clamp-1 font-display text-[13.5px] font-bold text-[#E8EEE5]">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 07 – HOW TO ORDER */}
        <section id="page-07" className="snap-page bg-[#090B09] py-20">
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <Kicker>07 · How to Order</Kicker>
              <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold tracking-tight text-[#E8EEE5]">
                Three calm, direct steps
              </h2>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {DELIVERY_STEPS.map((s, i) => (
                <Reveal key={s.stepNumber} delay={i * 80}>
                  <div className="flex h-full flex-col rounded-[24px] border border-line bg-[#151A15] p-7">
                    <span className="font-display text-5xl font-bold text-volt/30">
                      {s.stepNumber}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#E8EEE5]">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-[#A0AA9C]">
                      {s.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={150}>
              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-volt/25 bg-[#151A15] p-6 sm:flex-row sm:items-center">
                <p className="max-w-3xl text-[13.5px] leading-relaxed text-[#A0AA9C]">
                  {BRAND.shippingNote}
                </p>
                <a
                  href={DEFAULT_WA}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-volt px-6 py-3 text-[14px] font-bold text-[#090B09]"
                >
                  <WaIcon className="h-4 w-4" /> Order on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* PAGE 08 – CUSTOMER EXPERIENCE */}
        <section id="page-08" className="snap-page bg-[#151A15] py-20">
          <div className="site-container">
            <Reveal>
              <Kicker>08 · Customer Experience</Kicker>
              <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold tracking-tight text-[#E8EEE5]">
                Verified ratings &amp; community
              </h2>
            </Reveal>

            <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { label: "Google Reviews", val: "4.7/5", sub: "120 reviews", url: BRAND.googleBusinessUrl },
                { label: "Justdial", val: "4.6/5", sub: "121 ratings", url: BRAND.googleMapsUrl },
                { label: "YouTube", val: "91.6K", sub: "729 videos", url: BRAND.social.youtube.url },
                { label: "Instagram", val: "28.7K+", sub: "1,591 posts", url: BRAND.social.instagram.url },
              ].map((stat, i) => (
                <Reveal key={stat.label} delay={i * 60}>
                  <a
                    href={stat.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-[22px] border border-line bg-[#1C231C] p-6 transition hover:-translate-y-1 hover:border-volt/50"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-volt">
                      {stat.label}
                    </div>
                    <div className="mt-2 font-display text-3xl font-bold text-[#E8EEE5] sm:text-4xl">
                      {stat.val}
                    </div>
                    <div className="mt-1 text-[12.5px] text-[#A0AA9C]">{stat.sub} ↗</div>
                  </a>
                </Reveal>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {COMMUNITY_HIGHLIGHTS.slice(0, 3).map((c, i) => (
                <Reveal key={c.id} delay={i * 60}>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-full flex-col rounded-[20px] border border-line bg-[#1C231C] p-5 transition hover:border-volt/40"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-volt">
                      {c.platform}
                    </span>
                    <h3 className="mt-2 font-display text-[17px] font-bold text-[#E8EEE5]">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-[#A0AA9C]">
                      {c.excerpt}
                    </p>
                    <span className="mt-3 text-[12.5px] font-semibold text-volt">
                      {c.ctaLabel} →
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 09 – CONTACT & LOCATION */}
        <section id="page-09" className="snap-page bg-[#090B09] py-20">
          <div className="site-container">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <Reveal>
                <Kicker>09 · Contact &amp; Location</Kicker>
                <h2 className="mt-2 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-bold leading-[1.06] tracking-tight text-[#E8EEE5]">
                  Connect with Midhula Farm Hut
                </h2>
                <div className="mt-6 space-y-3 text-[14.5px] text-[#E8EEE5]/85">
                  <p>{BRAND.address}</p>
                  <p>
                    <a href={BRAND.primaryPhoneHref} className="text-volt hover:underline">
                      {BRAND.primaryPhoneDisplay}
                    </a>{" "}
                    ·{" "}
                    <a href={BRAND.secondaryPhoneHref} className="hover:text-volt">
                      {BRAND.secondaryPhoneDisplay}
                    </a>
                  </p>
                  <p>
                    <a href={BRAND.emailHref} className="hover:text-volt">
                      {BRAND.email}
                    </a>
                  </p>
                  <p className="font-mono text-[12px] text-[#A0AA9C]">{BRAND.hours}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={BRAND.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-[#151A15] px-5 py-2.5 text-[13px] font-semibold text-[#E8EEE5] hover:border-volt hover:text-volt"
                  >
                    Google Maps ↗
                  </a>
                  <a
                    href={BRAND.social.instagram.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-[#151A15] px-5 py-2.5 text-[13px] font-semibold text-[#E8EEE5] hover:border-volt hover:text-volt"
                  >
                    Instagram ↗
                  </a>
                  <a
                    href={BRAND.social.youtube.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-[#151A15] px-5 py-2.5 text-[13px] font-semibold text-[#E8EEE5] hover:border-volt hover:text-volt"
                  >
                    YouTube ↗
                  </a>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="rounded-[24px] border border-line bg-[#151A15] p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-[#E8EEE5]">
                    WhatsApp quick enquiry
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#A0AA9C]">
                    Includes fish name and direct product link automatically.
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const fd = new FormData(e.currentTarget);
                      const fishName = selectedFormFish
                        ? selectedFormFish.name
                        : "Multiple varieties / General enquiry";
                      const linkLine = selectedFormFish
                        ? `\nProduct link: ${buildProductUrl(selectedFormFish.id)}`
                        : "";
                      const msg = `Hello Midhula Farm Hut, I am ${fd.get("name") || ""}.\nInterested in: ${fishName}${linkLine}\nDelivery pin code: ${fd.get("pin") || "—"}\nPlease share live availability, price and courier details.`;
                      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
                    }}
                    className="mt-5 grid gap-3"
                  >
                    <input
                      name="name"
                      required
                      placeholder="Your name"
                      className="rounded-xl border border-line bg-[#1C231C] px-4 py-3 text-[#E8EEE5] placeholder:text-[#A0AA9C]/60 outline-none focus:border-volt"
                    />
                    <input
                      name="pin"
                      required
                      placeholder="Delivery city / pin code"
                      className="rounded-xl border border-line bg-[#1C231C] px-4 py-3 text-[#E8EEE5] placeholder:text-[#A0AA9C]/60 outline-none focus:border-volt"
                    />
                    <select
                      name="fish"
                      value={selectedFormFish ? selectedFormFish.id : "general"}
                      onChange={(e) =>
                        setSelectedFormFish(
                          FISH_COLLECTION.find((f) => f.id === e.target.value) ?? null
                        )
                      }
                      className="rounded-xl border border-line bg-[#1C231C] px-4 py-3 text-[#E8EEE5] outline-none focus:border-volt"
                    >
                      {FISH_COLLECTION.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                      <option value="general">Multiple varieties / General enquiry</option>
                    </select>
                    <button
                      type="submit"
                      className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-volt py-3.5 text-[14.5px] font-bold text-[#090B09] hover:brightness-110"
                    >
                      <WaIcon className="h-4 w-4" /> Send via WhatsApp
                    </button>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* PAGE 10 – FINAL FOOTER EXPERIENCE */}
        <footer id="page-10" className="snap-page bg-[#151A15] py-20">
          <div className="site-container flex flex-1 flex-col justify-between">
            <div className="my-auto max-w-4xl py-8">
              <Reveal>
                <div className="flex items-center gap-3">
                  <img
                    src={LOGO_SRC}
                    alt="Midhula Farm Hut logo"
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover ring-1 ring-volt/50"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-volt">
                    Midhula Farm Hut
                  </span>
                </div>
                <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.9rem)] font-bold leading-[1.0] tracking-tight text-[#E8EEE5]">
                  Bring more life to your aquarium.
                </h2>
                <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#A0AA9C]">
                  Ornamental and edible fish breeding farm in Thrissur, Kerala — safely
                  oxygen-packed for hobbyists across India.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setCatalogueCat("All")}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-volt px-7 py-3.5 text-[15px] font-bold text-[#090B09] transition hover:brightness-110"
                  >
                    Explore Our Collection <Arrow className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToPage("page-01")}
                    className="cursor-pointer rounded-full border border-line bg-[#1C231C] px-7 py-3.5 text-[15px] font-semibold text-[#E8EEE5] hover:border-volt hover:text-volt"
                  >
                    Back to Top ↑
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-line pt-6 text-[13px] text-[#A0AA9C] sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {TOP_NAV.map(([label, id]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => scrollToPage(id)}
                    className="cursor-pointer hover:text-volt"
                  >
                    {label}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] text-[#A0AA9C]/75">
                © {new Date().getFullYear()} Midhula Farm Hut · {BRAND.shortLocation}
              </span>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Enquiry / Shopping Bag Bar */}
      {enquiry.length > 0 && catalogueCat === null && (
        <div className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-lg items-center justify-between gap-3 rounded-full border border-volt/40 bg-[#151A15]/95 py-2 pl-5 pr-2 shadow-2xl backdrop-blur-xl">
          <span className="truncate text-[13px] font-medium text-[#E8EEE5]">
            <span className="font-bold text-volt">{enquiry.length}</span>{" "}
            {enquiry.length === 1 ? "item" : "items"} in bag
          </span>
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={() => setEnquiry([])}
              className="cursor-pointer rounded-full px-3 py-1.5 text-[12px] text-[#A0AA9C] hover:text-[#E8EEE5]"
            >
              Clear
            </button>
            <a
              href={bagUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-volt px-4 py-2 text-[12.5px] font-bold text-[#090B09]"
            >
              Send Bag <Arrow className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Overlays */}
      {catalogueCat !== null && (
        <CatalogueDrawer
          initialCategory={catalogueCat}
          enquiry={enquiry}
          onToggleEnquiry={toggleEnquiry}
          onSelectDetails={(f) => setDetailsFish(f)}
          onClose={() => setCatalogueCat(null)}
        />
      )}

      {detailsFish && (
        <ProductDetailsModal
          fish={detailsFish}
          inList={enquiry.some((e) => e.id === detailsFish.id)}
          onClose={() => setDetailsFish(null)}
          onToggleList={() => toggleEnquiry(detailsFish)}
          onOrderForm={handleOrderForm}
        />
      )}

      {lightboxIdx !== null && (
        <LightboxModal
          photos={galleryPhotos}
          index={lightboxIdx}
          onChange={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </div>
  );
}
