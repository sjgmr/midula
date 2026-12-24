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
  "https://images.pexels.com/photos/38852348/pexels-photo-38852348.jpeg?auto=compress&cs=tinysrgb&w=1000";
const HERO_VIDEO_SRC = "./hero-video.mp4";
const LOGO_SRC = "./logo.jpg";
const DEFAULT_WA = buildWhatsAppUrl(
  "Hello Midhula Farm Hut, I would like to enquire about current ornamental fish availability, prices and delivery details."
);

const buildProductUrl = (fishId: string) => `${SITE_URL}#fish-${fishId}`;

const buildProductWaUrl = (fish: FishItem) =>
  buildWhatsAppUrl(
    `Hello Midhula Farm Hut, I am interested in ${fish.name} (${fish.category}).\nProduct link: ${buildProductUrl(fish.id)}\nCould you please share live batch photos, price and delivery details?`
  );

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
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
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

const NAV: [string, string][] = [
  ["Fish Catalogue", "#fish"],
  ["Why Us", "#why"],
  ["Gallery", "#gallery"],
  ["Reviews", "#trust"],
  ["Order", "#order"],
  ["Contact", "#contact"],
];

/* ---------- navbar ---------- */

function Navbar({ enquiryCount }: { enquiryCount: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#090a09]/92 py-2.5 backdrop-blur-xl"
          : "border-b border-white/5 bg-[#090a09]/35 py-3 backdrop-blur-md"
      }`}
    >
      <div className="site-container flex items-center justify-between">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <img
            src={LOGO_SRC}
            alt="Midhula Farm Hut logo"
            width={40}
            height={40}
            className="h-9 w-9 rounded-full object-cover ring-1 ring-volt/40 sm:h-10 sm:w-10"
          />
          <div className="flex flex-col">
            <span className="font-display text-[15.5px] font-bold leading-none text-white sm:text-[17px]">
              Midhula Farm Hut
            </span>
            <span className="mt-0.5 hidden font-mono text-[9.5px] uppercase tracking-[0.2em] text-volt/85 sm:block">
              Ornamental Fish &amp; Live Feeds
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Primary navigation">
          {NAV.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap text-[13.5px] font-medium text-white/80 transition hover:text-volt"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={DEFAULT_WA}
            target="_blank"
            rel="noreferrer"
            className="relative flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-black shadow-[0_0_24px_rgba(198,255,74,0.22)] transition hover:-translate-y-0.5 hover:brightness-105"
          >
            <WaIcon className="h-4 w-4" />
            WhatsApp
            {enquiryCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-white text-[11px] font-bold text-black ring-2 ring-[#090a09]">
                {enquiryCount}
              </span>
            )}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition hover:border-volt/50 lg:hidden"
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
        <div className="mx-4 mt-2.5 rounded-2xl border border-white/12 bg-[#121413]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {NAV.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-white/85 transition hover:bg-white/5 hover:text-volt"
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href={DEFAULT_WA}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2.5 flex items-center justify-center gap-2 rounded-full bg-volt py-3 text-center text-[14px] font-bold text-black"
          >
            <WaIcon className="h-4 w-4" /> Enquire on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

/* ---------- hero ---------- */

function Hero() {
  const marqueeItems = [
    "Fancy Guppies",
    "Red Platy",
    "Polar Blue Cichlids",
    "Swordtails",
    "Bettas",
    "Zebra Fish",
    "Shrimps & Crabs",
    "Koi Carp",
    "Monster Fish",
    "Moina Culture",
    "Artemia Feeds",
    "All-India Dispatch",
  ];

  return (
    <section
      id="top"
      aria-label="Midhula Farm Hut Hero"
      className="hero-backdrop relative flex min-h-[58svh] flex-col justify-end overflow-hidden pt-20 pb-5 sm:min-h-[64svh] sm:pt-24 sm:pb-6 lg:min-h-[70svh] lg:max-h-[84svh] xl:min-h-[540px]"
    >
      {/* Full-bleed video sized proportionally to 16:9 (1280x720) across all screen sizes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <video
          src={HERO_VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Midhula Farm Hut ornamental fish moving in a circle"
          className="hero-video-frame h-full w-full object-cover object-center opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a09]/88 via-[#090a09]/22 to-[#090a09]/18" />
      </div>

      <div className="site-container relative z-10">
        <div className="grid items-end gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-volt backdrop-blur-md sm:px-3.5 sm:text-[10.5px]">
                <span className="pulse-dot h-2 w-2 rounded-full bg-volt" />
                Ornamental Fish &amp; Live Feeds
              </span>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="hero-text-shadow mt-2.5 font-display text-[clamp(2rem,5vw,4.35rem)] font-bold leading-[1.02] tracking-tight text-white">
                Living colour, <span className="text-volt">raised with care.</span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="hero-text-shadow mt-2.5 max-w-2xl text-[clamp(0.9rem,1.15vw,1.04rem)] leading-relaxed text-white/90">
                Farm-bred fancy guppies, platies, cichlids, bettas, shrimps, monster fish and live
                Moina cultures — packed with oxygen for Kerala &amp; All-India courier dispatch.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#fish"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-volt px-5 py-2.5 text-[14px] font-bold text-black shadow-[0_0_26px_rgba(198,255,74,0.28)] transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto sm:px-7 sm:py-3 sm:text-[15px]"
                >
                  Explore Fish <Arrow className="h-4 w-4" />
                </a>
                <a
                  href={DEFAULT_WA}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-black/45 px-5 py-2.5 text-[14px] font-semibold text-white backdrop-blur-md transition hover:border-volt/65 hover:text-volt sm:w-auto sm:px-7 sm:py-3 sm:text-[15px]"
                >
                  <WaIcon className="h-4 w-4" /> Enquire on WhatsApp
                </a>
              </div>
            </Reveal>

            {/* 3 Genuine Trust Indicators */}
            <Reveal delay={250}>
              <div className="hero-text-shadow mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-white/85 sm:text-[12.5px]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="text-volt">★</span> 4.7/5 Google · 120 reviews
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-volt" /> 91.6K YouTube Subscribers
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-volt" /> Oxygen-Packed All-India Dispatch
                </span>
              </div>
            </Reveal>
          </div>

          {/* Farm Pulse card (verified numbers only) */}
          <Reveal delay={220}>
            <div
              className="glass-panel rounded-2xl p-3.5 sm:rounded-3xl sm:p-4.5"
              aria-label="Farm community stats"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-volt">
                  Farm Pulse
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-white/70">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-volt" /> Direct from Farm
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center sm:gap-3">
                <div>
                  <div className="font-display text-[18px] font-bold leading-tight text-white sm:text-[21px]">
                    91.6K
                  </div>
                  <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/60">
                    YouTube
                  </div>
                </div>
                <div className="border-x border-white/10 px-1">
                  <div className="font-display text-[18px] font-bold leading-tight text-volt sm:text-[21px]">
                    4.7★
                  </div>
                  <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/60">
                    Google
                  </div>
                </div>
                <div>
                  <div className="font-display text-[18px] font-bold leading-tight text-white sm:text-[21px]">
                    28.7K+
                  </div>
                  <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-wider text-white/60">
                    Instagram
                  </div>
                </div>
              </div>
              <a
                href="#fish"
                className="mt-3 flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-[12px] font-medium text-white/90 transition hover:border-volt/50 hover:text-volt"
              >
                <span>Browse {FISH_COLLECTION.length} varieties</span>
                <Arrow className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="mt-4 overflow-hidden rounded-full border border-white/15 bg-black/40 py-2 backdrop-blur-md">
            <div className="marquee-track flex w-max gap-7 whitespace-nowrap px-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">
              {Array.from({ length: 2 }).map((_, k) => (
                <span key={k} className="flex gap-7">
                  {marqueeItems.map((t) => (
                    <span key={`${k}-${t}`} className="flex items-center gap-7">
                      {t} <span className="text-volt">✦</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- fish catalogue ---------- */

function FishCard({
  fish,
  index,
  inList,
  onToggle,
  onQuickView,
}: {
  fish: FishItem;
  index: number;
  inList: boolean;
  onToggle: () => void;
  onQuickView: () => void;
}) {
  return (
    <article
      id={`fish-${fish.id}`}
      className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#101211] transition duration-300 hover:-translate-y-1 hover:border-volt/40"
    >
      <div className="p-2 pb-0">
        <div className="relative overflow-hidden rounded-[16px]">
          <button
            type="button"
            onClick={onQuickView}
            className="block w-full cursor-pointer text-left"
            aria-label={`View details for ${fish.name}`}
          >
            <img
              src={fish.imageSrc}
              alt={fish.imageAlt}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          </button>
          <span className="absolute left-0 top-0 rounded-br-xl bg-[#0a0b0a]/90 px-3 py-1 font-mono text-[11.5px] font-medium text-white backdrop-blur">
            {String(index + 1).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={onQuickView}
            className="absolute right-2.5 top-2.5 rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/95 backdrop-blur transition hover:border-volt hover:bg-volt hover:text-black"
          >
            Details
          </button>
          <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85 backdrop-blur">
            {fish.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[18.5px] font-bold leading-snug text-white">
            {fish.name}
          </h3>
        </div>

        <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-white/60">
          {fish.shortDescription}
        </p>

        {/* Honest price & availability row */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.025] px-3 py-2 text-[11.5px]">
          <span className="font-semibold text-white">Ask for Price</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-volt">
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />
            Confirm on WhatsApp
          </span>
        </div>

        <div className="mt-4 flex gap-2">
          <a
            href={buildProductWaUrl(fish)}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-volt py-2.5 text-[13.5px] font-bold text-black transition hover:brightness-110"
          >
            <WaIcon className="h-4 w-4" /> Enquire
          </a>
          <button
            type="button"
            onClick={onToggle}
            className={`rounded-full px-4 py-2.5 text-[13px] font-semibold transition ${
              inList
                ? "bg-white text-black"
                : "border border-white/15 text-white hover:border-volt/60 hover:text-volt"
            }`}
          >
            {inList ? "✓ Listed" : "+ List"}
          </button>
        </div>
      </div>
    </article>
  );
}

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
  // Build a clean multi-photo gallery using verified existing catalogue images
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
      ...extras.map((e) => ({ src: e.imageSrc, alt: e.imageAlt, label: `${e.category} visual` })),
    ];
  }, [fish]);

  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
  }, [fish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${fish.name} details`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-[26px] border border-white/15 bg-[#101211] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3.5 top-3.5 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur transition hover:border-volt hover:text-volt"
        >
          <svg
            className="h-4.5 w-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M6 18L18 6" />
          </svg>
        </button>

        {/* Multi-photo gallery viewer */}
        <div className="bg-black/40 p-3 pb-0 sm:p-4 sm:pb-0">
          <div className="relative overflow-hidden rounded-[18px]">
            <img
              src={galleryPhotos[activeImg]?.src ?? fish.imageSrc}
              alt={galleryPhotos[activeImg]?.alt ?? fish.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/70 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-volt backdrop-blur">
              {fish.category}
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] text-white/80 backdrop-blur">
              Representative visual
            </span>
          </div>

          <div className="mt-2.5 flex gap-2">
            {galleryPhotos.map((photo, idx) => (
              <button
                key={`${fish.id}-thumb-${idx}`}
                type="button"
                onClick={() => setActiveImg(idx)}
                aria-label={`View photo ${idx + 1}: ${photo.label}`}
                className={`relative overflow-hidden rounded-xl border transition ${
                  activeImg === idx
                    ? "border-volt ring-1 ring-volt"
                    : "border-white/15 opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-14 w-20 object-cover sm:h-16 sm:w-24"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{fish.name}</h3>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/75">
            {fish.shortDescription}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-volt">
                Variety
              </div>
              <div className="mt-1 text-[13px] font-medium text-white">{fish.category}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-volt">
                Price
              </div>
              <div className="mt-1 text-[13px] font-semibold text-white">Ask for Price</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-volt">
                Size / Batch
              </div>
              <div className="mt-1 text-[13px] text-white/85">Shared on WhatsApp</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-volt">
                Availability
              </div>
              <div className="mt-1 text-[13px] text-volt">Confirm live stock</div>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-volt">
              Care Information
            </div>
            <p className="mt-1 text-[13.5px] text-white/80">{fish.careNote}</p>
            <p className="mt-1.5 text-[12px] text-white/50">
              {fish.availabilityLabel}. Live batch photos and courier details are shared directly before order confirmation.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={buildProductWaUrl(fish)}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-volt px-5 py-3 text-[14px] font-bold text-black transition hover:brightness-110"
            >
              <WaIcon className="h-4 w-4" /> Enquire on WhatsApp
            </a>
            <button
              type="button"
              onClick={onToggleList}
              className={`rounded-full px-5 py-3 text-[14px] font-semibold transition ${
                inList
                  ? "bg-white text-black"
                  : "border border-white/20 text-white hover:border-volt/60 hover:text-volt"
              }`}
            >
              {inList ? "✓ In List" : "+ Add to List"}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderForm(fish);
              }}
              className="w-full rounded-full border border-white/15 py-2.5 text-[13.5px] font-medium text-white/85 transition hover:border-volt/50 hover:text-volt sm:w-auto sm:px-5"
            >
              Use Enquiry Form ↓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Collection({
  enquiry,
  toggleEnquiry,
  onSelectForForm,
}: {
  enquiry: FishItem[];
  toggleEnquiry: (f: FishItem) => void;
  onSelectForForm: (fish: FishItem) => void;
}) {
  const [cat, setCat] = useState<FishCategory>("All");
  const [query, setQuery] = useState("");
  const [quickItem, setQuickItem] = useState<FishItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FISH_COLLECTION.filter((f) => {
      const matchCat = cat === "All" || f.category === cat;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.shortDescription.toLowerCase().includes(q) ||
        f.careNote.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  const resetFilters = () => {
    setCat("All");
    setQuery("");
  };

  return (
    <section id="fish" className="site-container scroll-mt-20 pt-12 sm:pt-16">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Kicker>Fish Catalogue</Kicker>
            <h2 className="mt-2.5 font-display text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-tight text-white">
              Ornamental fish &amp; live feeds
            </h2>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-80">
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guppy, betta, moina..."
              aria-label="Search fish varieties"
              className="w-full rounded-full border border-white/15 bg-[#111312] py-2.5 pl-10 pr-9 text-[13.5px] text-white placeholder:text-white/40 outline-none transition focus:border-volt/65"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/50 hover:text-volt"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </Reveal>

      <Reveal delay={70}>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar -mx-3 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {FISH_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition sm:px-4.5 sm:text-[13.5px] ${
                  cat === c
                    ? "bg-volt font-bold text-black"
                    : "border border-white/12 bg-white/[0.02] text-white/75 hover:border-volt/50 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="shrink-0 font-mono text-[11.5px] text-white/50">
            {filtered.length} of {FISH_COLLECTION.length} varieties
          </p>
        </div>
      </Reveal>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[22px] border border-white/10 bg-card p-10 text-center">
          <p className="font-display text-lg font-bold text-white">No varieties match your search</p>
          <p className="mt-1.5 text-[14px] text-white/55">
            Try another keyword or clear your filters to browse all {FISH_COLLECTION.length} listings.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-volt px-6 py-2.5 text-sm font-bold text-black transition hover:brightness-110"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((f, i) => (
            <Reveal key={f.id} delay={(i % 4) * 55}>
              <FishCard
                fish={f}
                index={FISH_COLLECTION.indexOf(f)}
                inList={enquiry.some((e) => e.id === f.id)}
                onToggle={() => toggleEnquiry(f)}
                onQuickView={() => setQuickItem(f)}
              />
            </Reveal>
          ))}
        </div>
      )}

      <p className="mt-5 text-center font-mono text-[11px] text-white/40">
        Representative visuals shown · Real batch photos, current size and pricing are confirmed on WhatsApp before dispatch.
      </p>

      {quickItem && (
        <ProductDetailsModal
          fish={quickItem}
          inList={enquiry.some((e) => e.id === quickItem.id)}
          onClose={() => setQuickItem(null)}
          onToggleList={() => toggleEnquiry(quickItem)}
          onOrderForm={onSelectForForm}
        />
      )}
    </section>
  );
}

/* ---------- why choose us ---------- */

const WHY_ITEMS = [
  {
    badge: "Farm-Raised Stock",
    title: "Naturally bred varieties",
    desc: "Ornamental and edible fish raised in Thrissur outdoor and tank setups so fish settle well in home aquariums.",
  },
  {
    badge: "Handling & Packing",
    title: "Oxygen-packed transit",
    desc: "Live fish are packed with oxygen for Kerala and All-India courier dispatch. Dispatch terms are confirmed beforehand.",
  },
  {
    badge: "Delivery Information",
    title: "Kerala & All-India reach",
    desc: "Courier availability, minimum order rules, dispatch days and charges are shared clearly based on your pin code.",
  },
  {
    badge: "Direct Support",
    title: "Talk straight to the farm",
    desc: "Real-time batch photos, pricing confirmation and Malayalam care guidance directly on WhatsApp (+91 81291 20437).",
  },
];

function WhyChooseUs() {
  return (
    <section id="why" className="site-container scroll-mt-20 pt-18 sm:pt-22">
      <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Kicker>Why Choose Us</Kicker>
          <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.6vw,2.85rem)] font-bold tracking-tight text-white">
            Honest fish farming, direct support
          </h2>
        </div>
        <p className="max-w-md text-[14px] text-white/55">
          Every enquiry is answered directly by the farm — clear photos, honest guidance and careful packing.
        </p>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_ITEMS.map((item, i) => (
          <Reveal key={item.title} delay={i * 70}>
            <div className="flex h-full flex-col rounded-[22px] border border-white/10 bg-card p-6 transition hover:-translate-y-1 hover:border-volt/40">
              <span className="w-fit rounded-full bg-volt/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-volt">
                {item.badge}
              </span>
              <h3 className="mt-4 font-display text-[18.5px] font-bold text-white">{item.title}</h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-white/58">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- farm gallery (real YouTube farm thumbnails & verified visuals) ---------- */

function FarmGallery() {
  return (
    <section id="gallery" className="site-container scroll-mt-20 pt-18 sm:pt-22">
      <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Kicker>Farm Gallery &amp; Guides</Kicker>
          <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.6vw,2.85rem)] font-bold tracking-tight text-white">
            Inside our tanks, breeding &amp; feeds
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={BRAND.social.youtube.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-black transition hover:brightness-105"
          >
            YouTube · 91.6K
          </a>
          <a
            href={BRAND.social.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-volt/50 hover:text-volt"
          >
            Instagram · 28.7K+
          </a>
        </div>
      </Reveal>

      {/* Real farm video thumbnails from official @Midhula_Farm_Hut channel */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {YOUTUBE_GUIDES.map((g, i) => (
          <Reveal key={g.id} delay={(i % 3) * 65}>
            <a
              href={g.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-card transition hover:-translate-y-1 hover:border-volt/35"
            >
              <div className="p-2 pb-0">
                <div className="relative overflow-hidden rounded-[16px]">
                  <img
                    src={`https://img.youtube.com/vi/${g.videoId}/hqdefault.jpg`}
                    alt={g.title}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-black/25 opacity-0 transition group-hover:opacity-100">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-volt text-black">
                      ▶
                    </span>
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/75 px-3 py-1 font-mono text-[10.5px] text-volt backdrop-blur">
                    {g.viewsLabel}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-volt">
                  {g.topic}
                </div>
                <h3 className="mt-1.5 font-display text-[17px] font-bold leading-snug text-white group-hover:text-volt">
                  {g.title}
                </h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-white/55">
                  {g.summary}
                </p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Real farm community updates, courier posts & reels */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COMMUNITY_HIGHLIGHTS.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 60}>
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-[20px] border border-white/10 bg-card p-5 transition hover:-translate-y-1 hover:border-volt/35"
            >
              <span className="w-fit rounded-full bg-volt/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-volt">
                {c.platform}
              </span>
              <h4 className="mt-3 font-display text-[16.5px] font-bold leading-snug text-white group-hover:text-volt">
                {c.title}
              </h4>
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-white/55">{c.excerpt}</p>
              <span className="mt-3.5 text-[13px] font-semibold text-volt">{c.ctaLabel} →</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- customer trust & our story (verified sources only) ---------- */

function CustomerTrust() {
  const profiles = [
    {
      platform: "Google Reviews",
      score: "4.7/5",
      detail: "120 verified reviews",
      note: "Read genuine buyer feedback on Midhula Farm Hut's official Google Business Profile.",
      url: BRAND.googleBusinessUrl,
      cta: "Read Google Reviews",
    },
    {
      platform: "Justdial Rating",
      score: "4.6/5",
      detail: "121 ratings",
      note: "Listed ornamental & edible fish farm in Nooluvally, Chembuchira, Thrissur.",
      url: BRAND.googleMapsUrl,
      cta: "View Location & Listing",
    },
    {
      platform: "Instagram Community",
      score: "28.7K+",
      detail: "1,591 posts & reels",
      note: "Daily farm reels, breeding updates and stock announcements on @midhula_farm_hut.",
      url: BRAND.social.instagram.url,
      cta: "Follow on Instagram",
    },
  ];

  return (
    <section id="trust" className="site-container scroll-mt-20 pt-18 sm:pt-22">
      <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Kicker>Customer Trust</Kicker>
          <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.6vw,2.85rem)] font-bold tracking-tight text-white">
            Verified ratings &amp; real community
          </h2>
        </div>
        <p className="max-w-md text-[14px] text-white/55">
          All ratings link directly to our public profiles — no fabricated reviews or stock avatars.
        </p>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        {profiles.map((p, i) => (
          <Reveal key={p.platform} delay={i * 75}>
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-[22px] border border-white/10 bg-card p-6 transition hover:-translate-y-1 hover:border-volt/40"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-volt">
                {p.platform}
              </span>
              <div className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
                {p.score}
              </div>
              <div className="mt-1 font-mono text-[11px] text-white/55">{p.detail}</div>
              <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-white/60">{p.note}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-volt group-hover:underline">
                {p.cta} <Arrow className="h-3.5 w-3.5" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Our Story */}
      <div className="mt-8 grid items-center gap-8 overflow-hidden rounded-[26px] border border-white/10 bg-card p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[18px]">
            <img
              src={STORY_IMG}
              alt="Planted freshwater aquarium at Midhula Farm Hut"
              loading="lazy"
              className="aspect-[16/11] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-black/75 px-4 py-2.5 backdrop-blur-md">
            <div className="min-w-0">
              <div className="truncate font-mono text-[10px] uppercase tracking-widest text-volt">
                Founder · {BRAND.founderHandle}
              </div>
              <div className="truncate text-[12px] text-white/80">
                Ornamental &amp; edible fish breeder
              </div>
            </div>
            <a
              href={BRAND.founderInstagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Founder Instagram profile"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt text-black transition hover:brightness-110"
            >
              <Arrow className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Kicker>Our Story</Kicker>
            <h3 className="mt-2.5 font-display text-[clamp(1.65rem,3vw,2.45rem)] font-bold leading-[1.08] tracking-tight text-white">
              Named with love in honor of Midhula.
            </h3>
          </Reveal>
          <Reveal delay={90}>
            <blockquote className="mt-4 border-l-2 border-volt pl-4 font-display text-[17px] leading-relaxed text-white/88 sm:text-[18.5px]">
              “{BRAND.storyQuote}”
            </blockquote>
            <a
              href={BRAND.storyQuoteUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-volt hover:underline"
            >
              Read original YouTube post →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- ordering experience ---------- */

function OrderFlow() {
  return (
    <section id="order" className="site-container scroll-mt-20 pt-18 sm:pt-22">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Kicker>Ordering Experience</Kicker>
        <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.6vw,2.85rem)] font-bold tracking-tight text-white">
          Simple WhatsApp ordering
        </h2>
        <p className="mt-2.5 text-[14.5px] text-white/58">
          Every order message automatically includes the fish variety and direct product link for fast confirmation.
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {DELIVERY_STEPS.map((s, i) => (
          <Reveal key={s.stepNumber} delay={i * 80}>
            <div className="relative h-full rounded-[22px] border border-white/10 bg-card p-6 transition hover:-translate-y-1 hover:border-volt/35 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-volt/15 font-mono text-[13px] font-bold text-volt ring-1 ring-volt/25">
                  {s.stepNumber}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">
                  Step {i + 1} of 3
                </span>
              </div>
              <h3 className="mt-5 font-display text-[19px] font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/58">{s.description}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={130}>
        <div className="mt-5 grid gap-4 rounded-[22px] border border-volt/25 bg-volt/[0.045] p-5 sm:grid-cols-2 sm:p-6">
          <div>
            <h3 className="font-display text-[15.5px] font-bold text-volt">
              Shipping &amp; Live Arrival
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-white/75">
              {BRAND.shippingNote}
            </p>
          </div>
          <div>
            <h3 className="font-display text-[15.5px] font-bold text-volt">
              Payment Confirmation
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-white/75">
              No online checkout charges on this site. Final item price, courier fee and payment
              details are confirmed directly with you on WhatsApp (+91 81291 20437) after verifying live stock.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- contact / enquiry ---------- */

function Contact({
  selectedFish,
  setSelectedFish,
}: {
  selectedFish: FishItem | null;
  setSelectedFish: (val: FishItem | null) => void;
}) {
  return (
    <section id="contact" className="site-container scroll-mt-20 py-18 sm:py-22">
      <div className="grid gap-8 overflow-hidden rounded-[26px] border border-white/10 bg-card p-5 sm:p-8 lg:grid-cols-2 lg:p-12">
        <Reveal>
          <Kicker>Verified Contact</Kicker>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.6vw,2.9rem)] font-bold leading-[1.06] tracking-tight text-white">
            Visit or message the farm directly
          </h2>
          <p className="mt-3.5 max-w-md text-[14.5px] leading-relaxed text-white/58">
            Send your selected fish and delivery pin code — we respond on WhatsApp with current
            availability, batch photos and courier options.
          </p>

          <div className="mt-7 space-y-3 text-[14px] text-white/80">
            <p>
              <span className="mr-2 text-volt">📍</span>
              {BRAND.address}
            </p>
            <p>
              <span className="mr-2 text-volt">📞</span>
              <a href={BRAND.primaryPhoneHref} className="hover:text-volt">
                {BRAND.primaryPhoneDisplay}
              </a>{" "}
              ·{" "}
              <a href={BRAND.secondaryPhoneHref} className="hover:text-volt">
                {BRAND.secondaryPhoneDisplay}
              </a>
            </p>
            <p>
              <span className="mr-2 text-volt">✉️</span>
              <a href={BRAND.emailHref} className="hover:text-volt">
                {BRAND.email}
              </a>
            </p>
            <p className="font-mono text-[12px] text-white/50">
              {BRAND.hours} · {BRAND.ratings.google}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-4 py-2 text-[13px] font-semibold text-white transition hover:border-volt/60 hover:text-volt"
              >
                Open in Google Maps
              </a>
              <a
                href={BRAND.googleBusinessUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-4 py-2 text-[13px] font-semibold text-white transition hover:border-volt/60 hover:text-volt"
              >
                Google Business Profile
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-[22px] border border-white/10 bg-[#0b0d0c] p-5 sm:p-7">
            <h3 className="font-display text-2xl font-bold text-white">WhatsApp quick order</h3>
            <p className="mt-1 font-mono text-[11.5px] text-white/45">
              Automatically includes fish name and direct product link.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const fishName = selectedFish ? selectedFish.name : "Multiple varieties / General enquiry";
                const linkLine = selectedFish ? `\nProduct link: ${buildProductUrl(selectedFish.id)}` : "";
                const msg = `Hello Midhula Farm Hut, I am ${fd.get("name") || ""}.\nInterested in: ${fishName}${linkLine}\nDelivery city / pin code: ${fd.get("pin") || "—"}\nPlease share live availability, price and courier details.`;
                window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
              }}
              className="mt-5 grid gap-3"
            >
              <input
                name="name"
                required
                placeholder="Your name"
                className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-volt/60 focus:ring-2 focus:ring-volt/20"
              />
              <input
                name="pin"
                required
                placeholder="Delivery city / pin code"
                className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-volt/60 focus:ring-2 focus:ring-volt/20"
              />
              <select
                name="fish"
                value={selectedFish ? selectedFish.id : "general"}
                onChange={(e) => {
                  const found = FISH_COLLECTION.find((f) => f.id === e.target.value) ?? null;
                  setSelectedFish(found);
                }}
                className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-white outline-none focus:border-volt/60 [&>option]:bg-[#121413]"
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
                className="mt-1 flex items-center justify-center gap-2 rounded-full bg-volt py-3.5 text-[14.5px] font-bold text-black transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <WaIcon className="h-4 w-4" /> Send via WhatsApp
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070807] pt-12 pb-24 lg:pb-10">
      <div className="site-container grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <img
              src={LOGO_SRC}
              alt="Midhula Farm Hut logo"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover ring-1 ring-volt/40"
            />
            <div>
              <div className="font-display text-[16px] font-bold leading-tight">
                Midhula Farm Hut
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-volt">
                Ornamental Fish Farm
              </div>
            </div>
          </div>
          <p className="mt-3.5 text-[13.5px] leading-relaxed text-white/55">
            Ornamental &amp; edible fish breeding farm in Nooluvally, Chembuchira, Thrissur. Safely
            oxygen-packed for Kerala &amp; All-India delivery.
          </p>
          <p className="mt-3 font-mono text-[11px] text-white/45">
            Founder:{" "}
            <a
              href={BRAND.founderInstagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-volt hover:underline"
            >
              {BRAND.founderHandle}
            </a>
          </p>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-volt">Navigate</h4>
          <ul className="mt-3 space-y-2 text-[13.5px] text-white/65">
            {NAV.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition hover:text-volt">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-volt">Varieties</h4>
          <ul className="mt-3 space-y-2 text-[13.5px] text-white/65">
            <li>
              <a href="#fish" className="transition hover:text-volt">
                Fancy Guppies &amp; Platies
              </a>
            </li>
            <li>
              <a href="#fish" className="transition hover:text-volt">
                Polar Blue &amp; Cichlids
              </a>
            </li>
            <li>
              <a href="#fish" className="transition hover:text-volt">
                Bettas &amp; Zebra Fish
              </a>
            </li>
            <li>
              <a href="#fish" className="transition hover:text-volt">
                Shrimps, Crayfish &amp; Crabs
              </a>
            </li>
            <li>
              <a href="#fish" className="transition hover:text-volt">
                Moina &amp; Artemia Feeds
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-volt">Connect</h4>
          <ul className="mt-3 space-y-2 text-[13.5px] text-white/65">
            <li>
              <a
                href={DEFAULT_WA}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-volt"
              >
                WhatsApp · {BRAND.primaryPhoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={BRAND.social.youtube.url}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-volt"
              >
                YouTube · 91.6K
              </a>
            </li>
            <li>
              <a
                href={BRAND.social.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-volt"
              >
                Instagram · 28.7K+
              </a>
            </li>
            <li>
              <a
                href={BRAND.social.facebook.url}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-volt"
              >
                Facebook · 28K+
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-container mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center font-mono text-[11px] text-white/40 sm:flex-row">
        <span>© {new Date().getFullYear()} Midhula Farm Hut. All rights reserved.</span>
        <span>{BRAND.shortLocation}</span>
      </div>
    </footer>
  );
}

/* ---------- mobile quick navigation dock ---------- */

function MobileBottomDock() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const ids = ["top", "fish", "gallery", "trust", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const items: { id: string; href: string; label: string; icon: ReactNode }[] = [
    {
      id: "top",
      href: "#top",
      label: "Home",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={1.9}>
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
        </svg>
      ),
    },
    {
      id: "fish",
      href: "#fish",
      label: "Fish",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={1.9}>
          <path d="M2 12s4-6 10-6c4.5 0 8 3 10 6-2 3-5.5 6-10 6-6 0-10-6-10-6z" />
          <circle cx="15" cy="11" r="1.2" fill="currentColor" />
        </svg>
      ),
    },
    {
      id: "gallery",
      href: "#gallery",
      label: "Gallery",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={1.9}>
          <polygon points="6 4 20 12 6 20 6 4" />
        </svg>
      ),
    },
    {
      id: "trust",
      href: "#trust",
      label: "Reviews",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={1.9}>
          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
        </svg>
      ),
    },
    {
      id: "contact",
      href: "#contact",
      label: "Order",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={1.9}>
          <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" />
        </svg>
      ),
    },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-3 bottom-[max(0.65rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-md rounded-2xl border border-white/15 bg-[#0e1110]/92 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl lg:hidden"
    >
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10.5px] font-medium transition ${
                isActive ? "bg-volt/15 text-volt" : "text-white/65 hover:text-white"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

/* ---------- app ---------- */

export default function App() {
  const [enquiry, setEnquiry] = useState<FishItem[]>([]);
  const [selectedFish, setSelectedFish] = useState<FishItem | null>(FISH_COLLECTION[0]);

  const toggleEnquiry = (f: FishItem) =>
    setEnquiry((prev) =>
      prev.some((e) => e.id === f.id) ? prev.filter((e) => e.id !== f.id) : [...prev, f]
    );

  const handleSelectForForm = (fish: FishItem) => {
    setSelectedFish(fish);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const enquiryUrl = useMemo(() => {
    const list = enquiry
      .map((f, i) => `${i + 1}. ${f.name} — ${buildProductUrl(f.id)}`)
      .join("\n");
    return buildWhatsAppUrl(
      `Hello Midhula Farm Hut, I am interested in:\n${list}\n\nPlease share live batch photos, prices and delivery details.`
    );
  }, [enquiry]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#090a09] font-sans text-white">
      <Navbar enquiryCount={enquiry.length} />
      <Hero />
      <main>
        <Collection
          enquiry={enquiry}
          toggleEnquiry={toggleEnquiry}
          onSelectForForm={handleSelectForForm}
        />
        <WhyChooseUs />
        <FarmGallery />
        <CustomerTrust />
        <OrderFlow />
        <Contact selectedFish={selectedFish} setSelectedFish={setSelectedFish} />
      </main>
      <Footer />
      <MobileBottomDock />

      {enquiry.length > 0 && (
        <div className="fixed inset-x-3 bottom-[calc(4.9rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-full border border-volt/35 bg-[#101211]/95 py-2 pl-5 pr-2 text-white shadow-[0_12px_45px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:bottom-5">
          <span className="truncate text-[13px] font-medium sm:text-[13.5px]">
            <span className="font-bold text-volt">{enquiry.length}</span>{" "}
            {enquiry.length === 1 ? "variety" : "varieties"} listed
          </span>
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={() => setEnquiry([])}
              className="rounded-full px-3 py-1.5 text-[12.5px] text-white/60 hover:text-white"
            >
              Clear
            </button>
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-volt px-4 py-2 text-[13px] font-bold text-black hover:brightness-110"
            >
              Send <Arrow className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
