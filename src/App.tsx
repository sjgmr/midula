import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BRAND,
  FISH_CATEGORIES,
  FISH_COLLECTION,
  DELIVERY_STEPS,
  YOUTUBE_GUIDES,
  COMMUNITY_HIGHLIGHTS,
  buildWhatsAppUrl,
  buildFishEnquiryMessage,
  type FishCategory,
  type FishItem,
} from "./data/farmData";

const STORY_IMG =
  "https://images.pexels.com/photos/38852348/pexels-photo-38852348.jpeg?auto=compress&cs=tinysrgb&w=1000";
const SHIPPING_IMG =
  "https://images.pexels.com/photos/32072434/pexels-photo-32072434.jpeg?auto=compress&cs=tinysrgb&w=1000";
const HERO_VIDEO_SRC = "./hero-video.mp4";
const LOGO_SRC = "./logo.jpg";
const DEFAULT_WA = buildWhatsAppUrl(
  "Hello Midhula Farm Hut, I would like to enquire about current ornamental fish availability, prices and delivery details."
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
  ["Collection", "#fish"],
  ["Live Delivery", "#shipping"],
  ["Reviews", "#reviews"],
  ["Guides", "#guides"],
  ["Our Farm", "#story"],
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
          ? "border-b border-white/10 bg-[#090a09]/88 py-2.5 backdrop-blur-xl"
          : "border-b border-white/5 bg-[#090a09]/35 py-3 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <img
            src={LOGO_SRC}
            alt="Midhula Farm Hut logo"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-white/25 sm:h-10 sm:w-10"
          />
          <div className="flex flex-col">
            <span className="font-display text-[15.5px] font-bold leading-none text-white sm:text-[17px]">
              Midhula Farm Hut
            </span>
            <span className="mt-0.5 hidden font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/55 sm:block">
              Ornamental Fish Farm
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
            className="relative flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-black shadow-[0_0_26px_rgba(198,255,74,0.28)] transition hover:-translate-y-0.5 hover:brightness-105"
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
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition hover:border-volt/50 lg:hidden"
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
      className="hero-backdrop relative flex min-h-[72svh] flex-col justify-end overflow-hidden pt-20 pb-5 sm:min-h-[78svh] sm:pt-24 sm:pb-7 lg:min-h-[84svh]"
    >
      {/* Scaled-down bright video stage so fish appear smaller & vivid on every viewport */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="relative h-full w-full max-w-[1160px] flex items-center justify-center px-0 sm:px-4">
          <video
            src={HERO_VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Midhula Farm Hut ornamental fish swimming"
            className="hero-video-frame h-auto w-[92%] max-h-[76%] rounded-none object-contain opacity-100 sm:w-[82%] md:w-[76%] lg:w-[72%] xl:w-[68%]"
          />
        </div>
        {/* Subtle bottom-only scrim for text legibility without darkening the bright hero video */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a09]/85 via-[#090a09]/14 to-transparent" />
        <div className="absolute -top-28 left-1/2 h-[22rem] w-[42rem] -translate-x-1/2 rounded-full bg-volt/10 blur-[120px]" />
      </div>

      {/* Reference-inspired 2-column bottom-aligned hero layout with compact spacing */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-5 lg:grid-cols-[1.22fr_0.78fr] lg:gap-8">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/95 backdrop-blur-md">
                <span className="pulse-dot h-2 w-2 rounded-full bg-volt" />
                Ornamental Fish Farm · Live Feeds
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="hero-text-shadow mt-3.5 font-display text-[clamp(2.15rem,5.2vw,4.35rem)] font-bold leading-[1.02] tracking-tight text-white">
                Healthy ornamental fish, <span className="text-volt">straight from our farm.</span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="hero-text-shadow mt-3 max-w-xl text-[clamp(0.92rem,1.2vw,1.06rem)] leading-relaxed text-white/90">
                Fancy guppies, platies, cichlids, bettas, shrimps, monster fish and live feeds —
                safely oxygen-packed and delivered across Kerala &amp; India.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#fish"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-volt px-6 py-3 text-[14px] font-bold text-black shadow-[0_0_32px_rgba(198,255,74,0.32)] transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto sm:px-7 sm:py-3.5 sm:text-[15px]"
                >
                  Browse collection <Arrow className="h-4 w-4" />
                </a>
                <a
                  href={DEFAULT_WA}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-black/40 px-6 py-3 text-[14px] font-semibold text-white backdrop-blur-md transition hover:border-volt/65 hover:text-volt sm:w-auto sm:px-7 sm:py-3.5 sm:text-[15px]"
                >
                  <WaIcon className="h-4 w-4" /> Message on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right-side Liquid Glass Highlights Card (inspired by reference) */}
          <Reveal delay={240}>
            <div
              className="glass-panel grid grid-cols-2 gap-3.5 rounded-2xl p-4 sm:gap-4 sm:rounded-3xl sm:p-5"
              aria-label="Farm highlights"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10 sm:h-10 sm:w-10">
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true">
                    <path
                      fill="#FF3B30"
                      d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8z"
                    />
                    <path fill="#FFFFFF" d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[17px] font-bold leading-tight text-white sm:text-[19px]">
                    91.6K
                  </div>
                  <div className="truncate font-mono text-[10px] uppercase tracking-wider text-white/70">
                    YouTube subs
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10 sm:h-10 sm:w-10">
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true">
                    <defs>
                      <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FD5949" />
                        <stop offset="50%" stopColor="#D6249F" />
                        <stop offset="100%" stopColor="#285AEB" />
                      </linearGradient>
                    </defs>
                    <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#igGrad)" />
                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                    <circle cx="17.2" cy="6.8" r="1.2" fill="#FFFFFF" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[17px] font-bold leading-tight text-white sm:text-[19px]">
                    28.7K+
                  </div>
                  <div className="truncate font-mono text-[10px] uppercase tracking-wider text-white/70">
                    Instagram
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-volt/30 bg-volt/15 text-volt sm:h-10 sm:w-10">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4.5 w-4.5 sm:h-5 sm:w-5"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[17px] font-bold leading-tight text-volt sm:text-[19px]">
                    4.7/5
                  </div>
                  <div className="truncate font-mono text-[10px] uppercase tracking-wider text-white/70">
                    120 reviews
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-sky-400/30 bg-sky-400/15 text-sky-300 sm:h-10 sm:w-10">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4.5 w-4.5 sm:h-5 sm:w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="1" y="4" width="15" height="12" rx="2" />
                    <path d="M16 8h4l3 3v5h-7V8z" />
                    <circle cx="5.5" cy="18.5" r="2" />
                    <circle cx="18.5" cy="18.5" r="2" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[17px] font-bold leading-tight text-white sm:text-[19px]">
                    All-India
                  </div>
                  <div className="truncate font-mono text-[10px] uppercase tracking-wider text-white/70">
                    Oxygen packed
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Compact Marquee */}
        <Reveal delay={180}>
          <div className="mt-5 overflow-hidden rounded-full border border-white/15 bg-black/35 py-2.5 backdrop-blur-md">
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

/* ---------- collection / showroom ---------- */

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
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#101211] transition duration-400 hover:-translate-y-1 hover:border-volt/40 hover:shadow-[0_18px_50px_rgba(198,255,74,0.08)]">
      <div className="p-2 pb-0">
        <div className="relative overflow-hidden rounded-[18px]">
          <button
            type="button"
            onClick={onQuickView}
            className="block w-full cursor-pointer text-left"
            aria-label={`Quick view ${fish.name}`}
          >
            <img
              src={fish.imageSrc}
              alt={fish.imageAlt}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.06]"
            />
          </button>
          <span className="absolute left-0 top-0 rounded-br-2xl bg-[#0a0b0a]/90 px-3.5 py-1.5 font-mono text-[12px] font-medium text-white backdrop-blur">
            {String(index + 1).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={onQuickView}
            aria-label={`View details for ${fish.name}`}
            className="absolute right-2.5 top-2.5 rounded-full border border-white/20 bg-black/65 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur transition hover:border-volt hover:bg-volt hover:text-black"
          >
            Quick View
          </button>
          <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85 backdrop-blur">
            {fish.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[19px] font-bold leading-snug text-white">{fish.name}</h3>
        <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-white/58">
          {fish.shortDescription}
        </p>
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-white/45">{fish.careNote}</p>
        <div className="my-4 border-t border-white/10" />
        <div className="flex gap-2">
          <a
            href={buildWhatsAppUrl(buildFishEnquiryMessage(fish.name))}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-volt py-2.5 text-[13.5px] font-bold text-black transition hover:brightness-110"
          >
            <WaIcon className="h-4 w-4" /> Enquire
          </a>
          <button
            type="button"
            onClick={onToggle}
            className={`rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition ${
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

function QuickViewModal({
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
  onOrderForm: (name: string) => void;
}) {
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
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={fish.name}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#101211] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3.5 top-3.5 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur transition hover:border-volt hover:text-volt"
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

        <div className="relative overflow-hidden">
          <img
            src={fish.imageSrc}
            alt={fish.imageAlt}
            className="aspect-[16/10] w-full object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/65 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-volt backdrop-blur">
            {fish.category}
          </span>
        </div>

        <div className="p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{fish.name}</h3>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/75">
            {fish.shortDescription}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-volt">
                Care Note
              </div>
              <div className="mt-1 text-[13px] text-white/80">{fish.careNote}</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-volt">
                Availability
              </div>
              <div className="mt-1 text-[13px] text-white/80">{fish.availabilityLabel}</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={buildWhatsAppUrl(buildFishEnquiryMessage(fish.name))}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-volt px-5 py-3 text-[14px] font-bold text-black transition hover:brightness-110"
            >
              <WaIcon className="h-4 w-4" /> WhatsApp Now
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
                onOrderForm(fish.name);
              }}
              className="w-full rounded-full border border-white/15 py-2.5 text-[13.5px] font-medium text-white/80 transition hover:border-volt/50 hover:text-volt sm:w-auto sm:px-5"
            >
              Fill Enquiry Form ↓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Showroom({
  enquiry,
  toggleEnquiry,
  onSelectForForm,
}: {
  enquiry: FishItem[];
  toggleEnquiry: (f: FishItem) => void;
  onSelectForForm: (name: string) => void;
}) {
  const [cat, setCat] = useState<FishCategory>("All");
  const [quickItem, setQuickItem] = useState<FishItem | null>(null);

  const filtered = useMemo(
    () => (cat === "All" ? FISH_COLLECTION : FISH_COLLECTION.filter((f) => f.category === cat)),
    [cat]
  );

  return (
    <section id="fish" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-14 sm:px-6 sm:pt-18 lg:px-8">
      <Reveal>
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <Kicker>01 · Collection</Kicker>
            <h2 className="mt-2.5 font-display text-[clamp(1.85rem,4vw,3rem)] font-bold tracking-tight text-white">
              Healthy fish &amp; live feeds
            </h2>
          </div>
          <p className="font-mono text-[11.5px] text-white/50">
            {filtered.length} of {FISH_COLLECTION.length} varieties · Tap any photo for details
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {FISH_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition sm:px-5 sm:py-2.5 sm:text-[13.5px] ${
                cat === c
                  ? "bg-volt font-bold text-black"
                  : "border border-white/12 bg-white/[0.02] text-white/70 hover:border-volt/50 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {filtered.map((f, i) => (
          <Reveal key={f.id} delay={(i % 3) * 70}>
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

      <p className="mt-5 text-center font-mono text-[11px] text-white/40">
        Representative visuals · Message us on WhatsApp for real photos of the current batch before ordering.
      </p>

      {quickItem && (
        <QuickViewModal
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

/* ---------- live delivery / shipping (reference-matched split) ---------- */

function Shipping() {
  const packingHighlights = [
    {
      title: "Fresh Oxygen Packing",
      detail:
        "Every bag is packed with clean farm water and pure oxygen so your fish stay calm and healthy throughout transit.",
    },
    {
      title: "Leak-Proof Double Bags",
      detail:
        "Thick double-layered bags with rounded corners prevent leaks and keep fish safe during courier handling.",
    },
    {
      title: "LIVE FISH Courier Cartons",
      detail:
        "Clearly labeled boxes shipped across Kerala and All-India. Confirm dispatch days and terms on WhatsApp before ordering.",
    },
  ];

  return (
    <section
      id="shipping"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-18 sm:px-6 sm:pt-22 lg:px-8"
    >
      <div className="grid items-center gap-8 overflow-hidden rounded-[28px] border border-white/10 bg-card p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-[20px]">
            <img
              src={SHIPPING_IMG}
              alt="Healthy ornamental fish raised at Midhula Farm Hut for safe live delivery"
              loading="lazy"
              className="aspect-[16/11] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full border border-volt/35 bg-black/70 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-wider text-volt backdrop-blur">
              Kerala &amp; All-India Courier
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Kicker>02 · Live Delivery</Kicker>
            <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.6vw,2.85rem)] font-bold leading-[1.08] tracking-tight text-white">
              Packed &amp; labeled for safe transit
            </h2>
          </Reveal>

          <div className="mt-6 space-y-4">
            {packingHighlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="flex gap-3.5 rounded-2xl border border-white/8 bg-white/[0.025] p-4 transition hover:border-volt/35">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-volt/15 font-mono text-[11px] font-bold text-volt">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-white/58">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Simple Ordering Steps */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {DELIVERY_STEPS.map((s, i) => (
          <Reveal key={s.stepNumber} delay={i * 80}>
            <div className="relative h-full overflow-hidden rounded-[22px] border border-white/10 bg-card p-6 transition hover:-translate-y-1 hover:border-volt/35">
              <span className="font-mono text-[11px] uppercase tracking-widest text-volt">
                Step {s.stepNumber}
              </span>
              <h3 className="mt-2 font-display text-[18px] font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/55">{s.description}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={140}>
        <div className="mt-4 rounded-2xl border border-volt/25 bg-volt/[0.05] px-5 py-4 text-center">
          <p className="mx-auto max-w-4xl text-[13px] leading-relaxed text-white/70">
            <span className="font-semibold text-volt">Shipping Note:</span> {BRAND.shippingNote}
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- reviews / testimonials ---------- */

function Reviews() {
  const ratings = [
    {
      platform: "Google",
      score: "4.7/5",
      base: "120 reviews",
      note: "Verified Google Business Profile for Midhula Farm Hut.",
      url: BRAND.googleBusinessUrl,
    },
    {
      platform: "Justdial",
      score: "4.6/5",
      base: "121 ratings",
      note: "Rated by local hobbyists, visitors and buyers.",
      url: BRAND.googleMapsUrl,
    },
    {
      platform: "YouTube",
      score: "91.6K",
      base: "729 videos · 235K+ top guide",
      note: "Trusted Malayalam breeding & live-feed guides.",
      url: BRAND.social.youtube.url,
    },
  ];

  return (
    <section
      id="reviews"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-18 sm:px-6 sm:pt-22 lg:px-8"
    >
      <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Kicker>03 · Reviews</Kicker>
          <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.6vw,2.85rem)] font-bold tracking-tight text-white">
            Trusted by hobbyists across India
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-volt/10 px-4 py-2">
          <span className="text-volt">★★★★★</span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/75">
            Community loved
          </span>
        </div>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        {ratings.map((r, i) => (
          <Reveal key={r.platform} delay={i * 90}>
            <a
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col items-center rounded-[24px] border border-white/10 bg-card p-7 text-center transition hover:-translate-y-1 hover:border-volt/40"
            >
              <div className="text-volt">★★★★★</div>
              <div className="mt-2.5 font-display text-4xl font-bold text-white sm:text-5xl">
                {r.score}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-volt">
                {r.platform} · {r.base}
              </div>
              <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-white/55">{r.note}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-volt group-hover:underline">
                View profile <Arrow className="h-3.5 w-3.5" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- guides & community ---------- */

function Guides() {
  return (
    <section
      id="guides"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-18 sm:px-6 sm:pt-22 lg:px-8"
    >
      <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Kicker>04 · YouTube &amp; Community</Kicker>
          <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.6vw,2.85rem)] font-bold tracking-tight text-white">
            Learn from 729 Malayalam guides
          </h2>
        </div>
        <a
          href={BRAND.social.youtube.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-black transition hover:-translate-y-0.5 hover:brightness-105"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-black text-[9px] text-volt">
            ▶
          </span>
          {BRAND.social.youtube.handle} · 91.6K
        </a>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {YOUTUBE_GUIDES.map((g, i) => (
          <Reveal key={g.id} delay={(i % 3) * 80}>
            <a
              href={g.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-card transition hover:-translate-y-1 hover:border-volt/35"
            >
              <div className="p-2 pb-0">
                <div className="relative overflow-hidden rounded-[18px]">
                  <img
                    src={`https://img.youtube.com/vi/${g.videoId}/hqdefault.jpg`}
                    alt={g.title}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition duration-700 group-hover:scale-105"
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

      {/* Community Highlights */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
          Latest farm updates &amp; reels
        </h3>
        <div className="flex flex-wrap gap-2">
          <a
            href={BRAND.social.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-4 py-2 text-[12.5px] font-semibold text-white transition hover:border-volt/50 hover:text-volt"
          >
            Instagram · 28.7K+
          </a>
          <a
            href={BRAND.social.facebook.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-4 py-2 text-[12.5px] font-semibold text-white transition hover:border-volt/50 hover:text-volt"
          >
            Facebook · 28K+
          </a>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COMMUNITY_HIGHLIGHTS.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 70}>
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-[22px] border border-white/10 bg-card p-6 transition hover:-translate-y-1 hover:border-volt/35"
            >
              <span className="w-fit rounded-full bg-volt/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-volt">
                {c.platform}
              </span>
              <h4 className="mt-3 font-display text-[17px] font-bold leading-snug text-white group-hover:text-volt">
                {c.title}
              </h4>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-white/55">{c.excerpt}</p>
              <span className="mt-4 text-[13px] font-semibold text-volt">{c.ctaLabel} →</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- our farm / story ---------- */

function Story() {
  return (
    <section
      id="story"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-18 sm:px-6 sm:pt-22 lg:px-8"
    >
      <div className="grid items-center gap-8 overflow-hidden rounded-[28px] border border-white/10 bg-card p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[20px]">
            <img
              src={STORY_IMG}
              alt="Planted freshwater aquarium at Midhula Farm Hut"
              loading="lazy"
              className="aspect-[4/3.6] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-black/70 px-4 py-3 backdrop-blur-md">
            <div className="min-w-0">
              <div className="truncate font-mono text-[10px] uppercase tracking-widest text-volt">
                Founder · {BRAND.founderHandle}
              </div>
              <div className="truncate text-[12.5px] text-white/80">
                Ornamental &amp; edible fish breeder
              </div>
            </div>
            <a
              href={BRAND.founderInstagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Founder Instagram profile"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-volt text-black transition hover:brightness-110"
            >
              <Arrow className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Kicker>05 · Our Farm</Kicker>
            <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.6vw,2.85rem)] font-bold leading-[1.06] tracking-tight text-white">
              A passion that became an identity.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <blockquote className="mt-5 border-l-2 border-volt pl-4 font-display text-[17.5px] leading-relaxed text-white/88 sm:text-[19px]">
              “{BRAND.storyQuote}”
            </blockquote>
            <a
              href={BRAND.storyQuoteUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2.5 inline-block text-sm font-semibold text-volt hover:underline"
            >
              Read the original post on YouTube →
            </a>
          </Reveal>

          <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
            {[
              ["91.6K", "YouTube"],
              ["28.7K+", "Instagram"],
              ["729", "Guides"],
            ].map(([n, l]) => (
              <div
                key={l}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-center"
              >
                <div className="font-display text-lg font-bold text-volt sm:text-2xl">{n}</div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-white/50">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- pricing ---------- */

const PLANS = [
  {
    name: "Hobbyist Starter",
    desc: "For a first home aquarium.",
    perks: [
      "Guppies, platies or swordtails",
      "Beginner-friendly varieties",
      "Care guidance on WhatsApp",
      "Kerala & All-India dispatch",
    ],
  },
  {
    name: "Breeder & Bulk Orders",
    desc: "For shops, breeders & collectors.",
    perks: [
      "Cichlids, bettas, zebras & monster fish",
      "Batch photos before dispatch",
      "Best-price bulk confirmation",
      "Oxygen-packed courier",
    ],
    featured: true,
  },
  {
    name: "Live Food & Feeds",
    desc: "Keep fry growing & colours bright.",
    perks: [
      "Moina live culture",
      "Peqon Artemia capsules",
      "Artemia & Spirulina flakes",
      "Papaya-leaf culture guide",
    ],
  },
];

function Pricing() {
  return (
    <section
      id="pricing"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-18 sm:px-6 sm:pt-22 lg:px-8"
    >
      <Reveal className="mx-auto max-w-2xl text-center">
        <Kicker>Batch Pricing</Kicker>
        <h2 className="mt-2.5 font-display text-[clamp(1.8rem,3.6vw,2.75rem)] font-bold tracking-tight text-white">
          Honest prices, confirmed per batch
        </h2>
        <p className="mt-3 text-[14.5px] text-white/58">
          Share your selection on WhatsApp — we confirm live availability, pricing and courier charges before payment.
        </p>
      </Reveal>
      <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3 lg:gap-5">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 80}>
            <div
              className={`relative flex h-full flex-col rounded-[26px] p-6 transition hover:-translate-y-1 sm:p-7 ${
                p.featured
                  ? "bg-volt text-black shadow-[0_18px_60px_rgba(198,255,74,0.2)]"
                  : "border border-white/10 bg-card text-white hover:border-volt/35"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-black px-3.5 py-1 font-mono text-[10px] uppercase tracking-widest text-volt">
                  Most enquired
                </span>
              )}
              <h3
                className={`font-display text-lg font-bold ${p.featured ? "text-black" : "text-volt"}`}
              >
                {p.name}
              </h3>
              <p className={`mt-1 text-sm ${p.featured ? "text-black/65" : "text-white/55"}`}>
                {p.desc}
              </p>
              <div className="mt-5 font-display text-[26px] font-bold leading-none sm:text-[30px]">
                Price on enquiry
              </div>
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.perks.map((k) => (
                  <li key={k} className="flex items-start gap-2.5 text-[13.5px]">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                        p.featured ? "bg-black text-volt" : "bg-volt/15 text-volt"
                      }`}
                    >
                      ✓
                    </span>
                    {k}
                  </li>
                ))}
              </ul>
              <a
                href={DEFAULT_WA}
                target="_blank"
                rel="noreferrer"
                className={`mt-7 flex items-center justify-center gap-2 rounded-full py-3 text-[14px] font-bold transition hover:-translate-y-0.5 ${
                  p.featured ? "bg-black text-volt" : "bg-volt text-black hover:brightness-110"
                }`}
              >
                <WaIcon className="h-4 w-4" /> Enquire on WhatsApp
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- contact / inquiry ---------- */

function Contact({
  selectedFish,
  setSelectedFish,
}: {
  selectedFish: string;
  setSelectedFish: (val: string) => void;
}) {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-18 sm:px-6 sm:py-22 lg:px-8"
    >
      <div className="grid gap-8 overflow-hidden rounded-[28px] border border-white/10 bg-card p-5 sm:p-8 lg:grid-cols-2 lg:p-12">
        <Reveal>
          <Kicker>06 · Visit / Order</Kicker>
          <h2 className="mt-2.5 font-display text-[clamp(1.85rem,3.6vw,2.9rem)] font-bold leading-[1.06] tracking-tight text-white">
            Ready to add colour to your tank?
          </h2>
          <p className="mt-3.5 max-w-md text-[14.5px] leading-relaxed text-white/58">
            Message us on WhatsApp with your selection and delivery pin code — we&apos;ll confirm
            stock, price and dispatch details directly.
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

        <Reveal delay={120}>
          <div className="rounded-[22px] border border-white/10 bg-[#0b0d0c] p-5 sm:p-7">
            <h3 className="font-display text-2xl font-bold text-white">Quick enquiry</h3>
            <p className="mt-1 font-mono text-[11.5px] text-white/45">
              Opens WhatsApp with your message ready to send.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const msg = `Hello Midhula Farm Hut, I am ${fd.get("name") || ""}. I am interested in ${selectedFish}. My delivery pin code is ${fd.get("pin") || "—"}. Please share availability, price and delivery details.`;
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
                value={selectedFish}
                onChange={(e) => setSelectedFish(e.target.value)}
                className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-white outline-none focus:border-volt/60 [&>option]:bg-[#121413]"
              >
                {FISH_COLLECTION.map((f) => (
                  <option key={f.id} value={f.name}>
                    {f.name}
                  </option>
                ))}
                <option value="Multiple varieties / General enquiry">
                  Multiple varieties / General enquiry
                </option>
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

/* ---------- structured multi-column footer (reference-matched) ---------- */

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070807] pt-12 pb-24 lg:pb-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <img
              src={LOGO_SRC}
              alt="Midhula Farm Hut logo"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-white/20"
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
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-volt">Explore</h4>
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
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-volt">Farm Stock</h4>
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

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 px-4 pt-6 text-center font-mono text-[11px] text-white/40 sm:flex-row sm:px-6 lg:px-8">
        <span>© {new Date().getFullYear()} Midhula Farm Hut. All rights reserved.</span>
        <span>Nooluvally, Chembuchira · Thrissur, Kerala</span>
      </div>
    </footer>
  );
}

/* ---------- mobile bottom navigation dock (inspired by reference) ---------- */

function MobileBottomDock() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const ids = ["top", "fish", "shipping", "guides", "contact"];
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
      id: "shipping",
      href: "#shipping",
      label: "Delivery",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={1.9}>
          <rect x="1" y="4" width="15" height="12" rx="2" />
          <path d="M16 8h4l3 3v5h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2" />
          <circle cx="18.5" cy="18.5" r="2" />
        </svg>
      ),
    },
    {
      id: "guides",
      href: "#guides",
      label: "Guides",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth={1.9}>
          <polygon points="6 4 20 12 6 20 6 4" />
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
      className="fixed inset-x-3 bottom-[max(0.65rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-md rounded-2xl border border-white/15 bg-[#0e1110]/90 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl lg:hidden"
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
  const [selectedFish, setSelectedFish] = useState<string>(FISH_COLLECTION[0].name);

  const toggleEnquiry = (f: FishItem) =>
    setEnquiry((prev) =>
      prev.some((e) => e.id === f.id) ? prev.filter((e) => e.id !== f.id) : [...prev, f]
    );

  const handleSelectForForm = (fishName: string) => {
    setSelectedFish(fishName);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const enquiryUrl = useMemo(() => {
    const list = enquiry.map((f, i) => `${i + 1}. ${f.name}`).join("\n");
    return buildWhatsAppUrl(
      `Hello Midhula Farm Hut, I am interested in:\n${list}\n\nPlease share current availability, price and delivery details.`
    );
  }, [enquiry]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#090a09] font-sans text-white">
      <Navbar enquiryCount={enquiry.length} />
      <Hero />
      <main>
        <Showroom
          enquiry={enquiry}
          toggleEnquiry={toggleEnquiry}
          onSelectForForm={handleSelectForForm}
        />
        <Shipping />
        <Reviews />
        <Guides />
        <Story />
        <Pricing />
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
