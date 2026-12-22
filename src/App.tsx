import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BRAND, TRUST_HIGHLIGHTS, FISH_CATEGORIES, FISH_COLLECTION, DELIVERY_STEPS,
  YOUTUBE_GUIDES, COMMUNITY_HIGHLIGHTS, buildWhatsAppUrl, buildFishEnquiryMessage,
  type FishCategory, type FishItem,
} from "./data/farmData";

const STORY_IMG = "https://images.pexels.com/photos/38852348/pexels-photo-38852348.jpeg?auto=compress&cs=tinysrgb&w=1000";
const HERO_VIDEO_SRC = "./hero-video.mp4";
const DEFAULT_WA = buildWhatsAppUrl("Hello Midhula Farm Hut, I would like to enquire about current ornamental fish availability, prices and delivery details.");

/* ---------- primitives ---------- */

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

const Fish = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 64 32" className={className} fill="currentColor" aria-hidden>
    <path d="M2 16c8-10 22-14 36-10 6 2 11 5 14 10-3 5-8 8-14 10C24 30 10 26 2 16Zm40-3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM52 16l10-10v20L52 16Z" />
  </svg>
);

const WaIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" />
    <path d="M9 9.5c.5 2.5 3 5 5.5 5.5l1-1.5 2 1c-.5 1.5-1.5 2-3 1.5-3-1-6-4-7-7-.5-1.5 0-2.5 1.5-3l1 2L9 9.5Z" />
  </svg>
);

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-volt">
      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-volt align-middle" />
      {children}
    </p>
  );
}

const NAV: [string, string][] = [
  ["Collection", "#fish"],
  ["Our Farm", "#story"],
  ["How to Order", "#order"],
  ["Pricing", "#pricing"],
  ["Guides", "#guides"],
  ["Community", "#community"],
  ["Contact", "#contact"],
];

/* ---------- navbar ---------- */

function Navbar({ enquiryCount }: { enquiryCount: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-white/10 bg-[#090a09]/85 py-3 backdrop-blur-xl" : "border-b border-white/10 bg-[#090a09]/60 py-4 backdrop-blur-md"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-volt text-black"><Fish className="h-4 w-4" /></span>
          <span className="font-display text-[17px] font-700 font-bold leading-none text-white">Midhula Farm Hut</span>
        </a>
        <nav className="hidden items-center gap-7 xl:flex">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className="text-[13.5px] font-medium text-white/70 transition hover:text-volt">{l}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 xl:flex">
          <a href={DEFAULT_WA} target="_blank" rel="noreferrer" className="relative flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-black shadow-[0_0_30px_rgba(198,255,74,0.25)] transition hover:-translate-y-0.5 hover:brightness-105">
            WhatsApp <Arrow className="h-4 w-4" />
            {enquiryCount > 0 && <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-bold text-black ring-2 ring-[#090a09]">{enquiryCount}</span>}
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="text-white xl:hidden" aria-label="Menu">
          <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">{open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </div>
      {open && (
        <div className="mx-4 mt-3 rounded-2xl border border-white/10 bg-[#121413] p-4 shadow-2xl xl:hidden">
          {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-medium text-white/80 hover:bg-white/5 hover:text-volt">{l}</a>)}
          <a href={DEFAULT_WA} target="_blank" rel="noreferrer" className="mt-2 flex items-center justify-center gap-2 rounded-full bg-volt py-3 text-center font-bold text-black">WhatsApp <Arrow className="h-4 w-4" /></a>
        </div>
      )}
    </header>
  );
}

/* ---------- hero ---------- */

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#090a09] pt-28 pb-10 sm:pt-32">
      {/* Full-bleed background video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Midhula Farm Hut cinematic ornamental fish video"
          className="h-full w-full object-cover object-center"
        />
        {/* Layered cinematic overlays for crisp text legibility & seamless page blend */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090a09]/92 via-[#090a09]/55 to-[#090a09]/15" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090a09] via-[#090a09]/35 to-[#090a09]/60" />
        <div className="pointer-events-none absolute -top-40 left-1/4 h-[30rem] w-[48rem] rounded-full bg-volt/10 blur-[150px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pt-10 sm:pt-16">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md">
                <span className="pulse-dot h-2 w-2 rounded-full bg-volt" /> Nooluvally · Chembuchira · Thrissur — Open 24 hrs
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 font-display text-[2.85rem] font-bold leading-[0.98] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-[4.8rem]">
                Healthy ornamental fish, <span className="text-volt">bred with love</span> in Thrissur.
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/80 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                Midhula Farm Hut is an ornamental &amp; edible fish breeding farm — guppies, platies, cichlids, bettas, shrimps, monster fish and live feeds — with oxygen-packed delivery across Kerala &amp; all of India.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#fish" className="flex items-center gap-2 rounded-full bg-volt px-7 py-3.5 text-[15px] font-bold text-black shadow-[0_0_40px_rgba(198,255,74,0.3)] transition hover:-translate-y-0.5 hover:brightness-105">
                  Browse collection <Arrow className="h-4 w-4" />
                </a>
                <a href={DEFAULT_WA} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur-md transition hover:border-volt/60 hover:text-volt">
                  <WaIcon className="h-4 w-4" /> Enquire on WhatsApp
                </a>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <div className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
                {[["91.6K", "YouTube subs"], ["729", "Malayalam guides"], ["4.7★", "Google · 120 reviews"], ["4.6★", "Justdial · 121 ratings"]].map(([n, l]) => (
                  <div key={l}>
                    <div className="font-display text-[22px] font-bold text-volt drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">{n}</div>
                    <div className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-white/65">{l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right-side minimal video controls & badges */}
          <Reveal delay={300} className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <div className="rounded-2xl border border-white/15 bg-black/50 px-4 py-3 backdrop-blur-md">
                <div className="font-display text-lg font-bold text-white">28.7K+</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-white/60">Instagram family</div>
              </div>
              <div className="rounded-2xl border border-volt/35 bg-black/50 px-4 py-3 backdrop-blur-md">
                <div className="font-display text-lg font-bold text-volt">All-India</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-white/60">Oxygen-packed courier</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pause background video" : "Play background video"}
                className="flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white/85 backdrop-blur-md transition hover:border-volt/60 hover:text-volt"
              >
                {isPlaying ? (
                  <>
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
                    Pause
                  </>
                ) : (
                  <>
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86Z" /></svg>
                    Play
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute background video" : "Mute background video"}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/55 text-white/85 backdrop-blur-md transition hover:border-volt/60 hover:text-volt"
              >
                {isMuted ? (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                    <path d="m22 9-6 6M16 9l6 6" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                )}
              </button>
            </div>
          </Reveal>
        </div>

        {/* marquee */}
        <Reveal delay={150}>
          <div className="mt-12 overflow-hidden rounded-full border border-white/15 bg-black/45 py-3.5 backdrop-blur-md sm:mt-16">
            <div className="marquee-track flex w-max gap-8 whitespace-nowrap px-4 font-mono text-[12px] uppercase tracking-[0.2em] text-white/65">
              {Array.from({ length: 2 }).map((_, k) => (
                <span key={k} className="flex gap-8">
                  {["Fancy Guppies", "Red Platy", "Polar Blue Cichlids", "Swordtails", "Bettas", "Zebra Fish", "Shrimps & Crabs", "Koi Carp", "Monster Fish", "Moina Culture", "Artemia Feeds", "Aquaculture Consultancy"].map((t) => (
                    <span key={t} className="flex items-center gap-8">{t} <span className="text-volt">✦</span></span>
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

/* ---------- trust strip ---------- */

function TrustStrip() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-12">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {TRUST_HIGHLIGHTS.map((t, i) => (
          <Reveal key={t.id} delay={i * 80}>
            <div className="h-full rounded-2xl border border-white/10 bg-card p-5 transition duration-500 hover:-translate-y-1 hover:border-volt/40">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-volt">{t.label}</div>
              <div className="mt-1.5 font-display text-[17px] font-bold text-white">{t.value}</div>
              <p className="mt-1 text-[12px] leading-relaxed text-white/45">{t.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- collection (reference-matched) ---------- */

function FishCard({ fish, index, inList, onToggle }: { fish: FishItem; index: number; inList: boolean; onToggle: () => void }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#101211] transition duration-500 hover:-translate-y-1.5 hover:border-volt/35 hover:shadow-[0_20px_60px_rgba(198,255,74,0.08)]">
      <div className="p-2 pb-0">
        <div className="relative overflow-hidden rounded-[20px]">
          <img src={fish.imageSrc} alt={fish.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
          <span className="absolute left-0 top-0 rounded-br-2xl bg-[#0a0b0a] px-4 py-2 font-mono text-[13px] text-white">{String(index + 1).padStart(2, "0")}</span>
          <a href={buildWhatsAppUrl(buildFishEnquiryMessage(fish.name))} target="_blank" rel="noreferrer" aria-label={`Enquire about ${fish.name}`}
            className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur transition hover:border-transparent hover:bg-volt hover:text-black">
            <Arrow className="h-4.5 w-4.5" />
          </a>
          <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80 backdrop-blur">{fish.category}</span>
        </div>
      </div>
      <div className="p-6 pt-5">
        <h3 className="font-display text-[21px] font-bold leading-tight text-white">{fish.name}</h3>
        <p className="mt-2 min-h-[60px] text-[13.5px] leading-relaxed text-white/55">{fish.shortDescription}</p>
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-white/45">{fish.careNote}</p>
        <div className="my-4 border-t border-white/10" />
        <div className="flex gap-2">
          <a href={buildWhatsAppUrl(buildFishEnquiryMessage(fish.name))} target="_blank" rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-volt py-3 text-[14px] font-bold text-black transition hover:brightness-110">
            <WaIcon className="h-4 w-4" /> Enquire
          </a>
          <button onClick={onToggle}
            className={`rounded-full px-5 py-3 text-[14px] font-semibold transition ${inList ? "bg-white text-black" : "border border-white/15 text-white hover:border-volt/60 hover:text-volt"}`}>
            {inList ? "✓ Listed" : "+ List"}
          </button>
        </div>
      </div>
    </article>
  );
}

function FishCollection({ enquiry, toggleEnquiry }: { enquiry: FishItem[]; toggleEnquiry: (f: FishItem) => void }) {
  const [cat, setCat] = useState<FishCategory>("All");
  const filtered = useMemo(() => (cat === "All" ? FISH_COLLECTION : FISH_COLLECTION.filter((f) => f.category === cat)), [cat]);
  return (
    <section id="fish" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24">
      <Reveal>
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <p className="max-w-md text-[15px] text-white/70">Directly on WhatsApp, choose a variety or get a quick care guide.</p>
          <p className="font-mono text-[12px] text-white/45">{FISH_COLLECTION.length} varieties · Representative visuals</p>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-6 flex flex-wrap gap-2">
          {FISH_CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2.5 text-[13.5px] font-medium transition ${cat === c ? "bg-volt font-bold text-black" : "border border-white/12 bg-transparent text-white/65 hover:border-volt/50 hover:text-white"}`}>
              {c}
            </button>
          ))}
        </div>
      </Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((f, i) => (
          <Reveal key={f.id} delay={(i % 3) * 90}>
            <FishCard fish={f} index={FISH_COLLECTION.indexOf(f)} inList={enquiry.some((e) => e.id === f.id)} onToggle={() => toggleEnquiry(f)} />
          </Reveal>
        ))}
      </div>
      <Reveal delay={120}>
        <p className="mt-6 text-center font-mono text-[11.5px] text-white/35">Photos are representative visuals · Ask us on WhatsApp for real photos of the current batch before ordering.</p>
      </Reveal>
    </section>
  );
}

/* ---------- features ---------- */

const FEATURES = [
  { icon: "🌿", t: "Natural Breeding Conditions", d: "Fish raised in natural Thrissur outdoor and tank conditions — hardy, healthy stock for home aquariums." },
  { icon: "💬", t: "Direct WhatsApp Support", d: "Real-time batch photos, pricing and stock confirmation from the farm itself on +91 81291 20437." },
  { icon: "📦", t: "Oxygen-Packed Delivery", d: "Live fish packed with oxygen for Kerala & All-India courier dispatch, with terms confirmed before dispatch." },
  { icon: "🎓", t: "Malayalam Care Guides", d: "729 free YouTube guides on breeding, live food culture and tank setup — 91.6K subscribers strong." },
  { icon: "🐛", t: "Live Food & Feeds", d: "Moina live culture, Peqon Artemia capsules and Spirulina flakes to raise fry and keep colours vibrant." },
  { icon: "🐠", t: "Monster & Edible Fish", d: "Alligator Gar, Redtail Catfish, Koi Carp and edible fish breeding — from nano tanks to full ponds." },
  { icon: "🩺", t: "Aquaculture Consultancy", d: "Fisheries management, sustainable fisheries and aquaculture advisory for farmers and new breeders." },
  { icon: "❤️", t: "Named With Love", d: "Founded in honour of the founder's sister, Midhula — a passion that grew into a home, a dream and an identity." },
];

function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Kicker>Why Midhula</Kicker>
        <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">From our tanks to your home</h2>
        <p className="mt-4 text-white/55">Every order is handled personally by the farm — no middlemen, no guesswork.</p>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <Reveal key={f.t} delay={(i % 4) * 90}>
            <div className="group h-full rounded-3xl border border-white/10 bg-card p-6 transition duration-500 hover:-translate-y-1.5 hover:border-volt/40">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-volt/12 text-[22px] ring-1 ring-volt/25 transition group-hover:scale-110">{f.icon}</div>
              <h3 className="mt-5 font-display text-[17px] font-bold text-white">{f.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">{f.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- story ---------- */

function Story() {
  return (
    <section id="story" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24">
      <div className="grid items-center gap-10 overflow-hidden rounded-[28px] border border-white/10 bg-card p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[20px]">
            <img src={STORY_IMG} alt="Planted freshwater aquarium at the farm" className="aspect-[4/4.4] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute left-0 top-0 rounded-br-2xl bg-[#0a0b0a] px-4 py-2 font-mono text-[13px] text-white">Farm</span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/70 px-4 py-3 backdrop-blur">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-volt">Founder · {BRAND.founderHandle}</div>
              <div className="text-[13px] text-white/70">Ornamental & edible fish breeder, Thrissur</div>
            </div>
            <a href={BRAND.founderInstagramUrl} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-volt text-black transition hover:brightness-110"><Arrow className="h-4 w-4" /></a>
          </div>
        </Reveal>
        <div>
          <Reveal><Kicker>Our Farm</Kicker>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl">A passion that became an identity.</h2>
          </Reveal>
          <Reveal delay={120}>
            <blockquote className="mt-7 border-l-2 border-volt pl-5 font-display text-[19px] leading-relaxed text-white/85">“{BRAND.storyQuote}”</blockquote>
            <a href={BRAND.storyQuoteUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-volt hover:underline">Read the original post on YouTube →</a>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-6 text-[15px] leading-relaxed text-white/55">Today, Midhula Farm Hut stands as a trusted ornamental and edible fish breeding farm in Nooluvally, Chembuchira — sharing daily farm updates, breeding knowledge and healthy fish with 90,000+ hobbyists on YouTube.</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[["91.6K", "YouTube subs"], ["28.7K+", "Instagram"], ["729", "Guide videos"]].map(([n, l], i) => (
              <Reveal key={l} delay={i * 90}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                  <div className="font-display text-xl font-bold text-volt sm:text-2xl">{n}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-white/45">{l}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- order / pricing ---------- */

function Order() {
  return (
    <section id="order" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Kicker>How to order</Kicker>
        <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">Three simple steps</h2>
      </Reveal>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {DELIVERY_STEPS.map((s, i) => (
          <Reveal key={s.stepNumber} delay={i * 120}>
            <div className="relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-card p-8 transition hover:-translate-y-1.5 hover:border-volt/40">
              <span className="font-display text-6xl font-bold text-white/10">{s.stepNumber}</span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">{s.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/55">{s.description}</p>
              <span className="absolute right-0 top-0 rounded-bl-2xl bg-volt/10 px-4 py-2 font-mono text-[11px] text-volt">0{i + 1}</span>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={200}>
        <div className="mt-6 rounded-[28px] border border-volt/25 bg-volt/[0.06] p-7 text-center sm:p-9">
          <h3 className="font-display text-lg font-bold text-volt">📦 Shipping note</h3>
          <p className="mx-auto mt-2 max-w-3xl text-[13.5px] leading-relaxed text-white/65">{BRAND.shippingNote}</p>
        </div>
      </Reveal>
    </section>
  );
}

const PLANS = [
  { name: "Hobbyist Starter", desc: "For a first home aquarium.", perks: ["Guppies, platies or swordtails", "Beginner-friendly varieties", "Care guidance on WhatsApp", "Kerala & All-India dispatch"] },
  { name: "Breeder & Bulk Orders", desc: "For shops, breeders & collectors.", perks: ["Cichlids, bettas, zebras & monster fish", "Batch photos before dispatch", "Best-price bulk confirmation", "Oxygen-packed courier"], featured: true },
  { name: "Live Food & Feeds", desc: "Keep fry growing & colours bright.", perks: ["Moina live culture", "Peqon Artemia capsules", "Artemia & Spirulina flakes", "Papaya-leaf culture guide"] },
];

function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Kicker>Pricing</Kicker>
        <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">Honest prices, confirmed per batch</h2>
        <p className="mt-4 text-white/55">No fixed price list — every batch is different. Share your selection on WhatsApp and we confirm availability, price and courier charges before you pay anything.</p>
      </Reveal>
      <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 110}>
            <div className={`relative flex h-full flex-col rounded-[28px] p-8 transition duration-500 hover:-translate-y-1.5 ${p.featured ? "bg-volt text-black shadow-[0_20px_80px_rgba(198,255,74,0.2)] lg:scale-[1.04]" : "border border-white/10 bg-card text-white hover:border-volt/35"}`}>
              {p.featured && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-black px-4 py-1 font-mono text-[10.5px] uppercase tracking-widest text-volt">Most enquired</span>}
              <h3 className={`font-display text-lg font-bold ${p.featured ? "text-black" : "text-volt"}`}>{p.name}</h3>
              <p className={`mt-1 text-sm ${p.featured ? "text-black/60" : "text-white/50"}`}>{p.desc}</p>
              <div className="mt-6 font-display text-[32px] font-bold leading-none">Price on enquiry</div>
              <p className={`mt-2 font-mono text-[11px] ${p.featured ? "text-black/55" : "text-white/40"}`}>Confirmed on WhatsApp before dispatch</p>
              <ul className="mt-7 flex-1 space-y-3">
                {p.perks.map((k) => (
                  <li key={k} className="flex items-start gap-3 text-[14px]">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${p.featured ? "bg-black text-volt" : "bg-volt/15 text-volt"}`}>✓</span>{k}
                  </li>
                ))}
              </ul>
              <a href={DEFAULT_WA} target="_blank" rel="noreferrer" className={`mt-8 flex items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-bold transition hover:-translate-y-0.5 ${p.featured ? "bg-black text-volt" : "bg-volt text-black hover:brightness-110"}`}>
                <WaIcon className="h-4 w-4" /> Enquire on WhatsApp
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- guides ---------- */

function Guides() {
  return (
    <section id="guides" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24">
      <Reveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div>
          <Kicker>YouTube guides</Kicker>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">Learn from 729 Malayalam guides</h2>
        </div>
        <a href={BRAND.social.youtube.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-volt px-6 py-3 text-sm font-bold text-black transition hover:-translate-y-0.5 hover:brightness-105">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-black text-[9px] text-volt">▶</span> {BRAND.social.youtube.handle} · 91.6K
        </a>
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {YOUTUBE_GUIDES.map((g, i) => (
          <Reveal key={g.id} delay={(i % 3) * 100}>
            <a href={g.url} target="_blank" rel="noreferrer" className="group block h-full overflow-hidden rounded-[28px] border border-white/10 bg-card transition duration-500 hover:-translate-y-1.5 hover:border-volt/35">
              <div className="p-2 pb-0">
                <div className="relative overflow-hidden rounded-[20px]">
                  <img src={`https://img.youtube.com/vi/${g.videoId}/hqdefault.jpg`} alt={g.title} loading="lazy" className="aspect-video w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 grid place-items-center bg-black/25 opacity-0 transition group-hover:opacity-100"><span className="grid h-13 w-13 place-items-center rounded-full bg-volt p-4 text-black">▶</span></span>
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/75 px-3 py-1 font-mono text-[10.5px] text-volt backdrop-blur">{g.viewsLabel}</span>
                </div>
              </div>
              <div className="p-6 pt-5">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-volt">{g.topic}</div>
                <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-white">{g.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">{g.summary}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- testimonials + community ---------- */

function Testimonials() {
  const ratings = [
    { platform: "Google", score: "4.7/5", base: "120 reviews", note: "Verified Google Business Profile for Midhula Farm Hut, Chembuchira.", url: BRAND.googleBusinessUrl },
    { platform: "Justdial", score: "4.6/5", base: "121 ratings", note: "Listed farm rating from Justdial visitors and buyers.", url: BRAND.googleMapsUrl },
    { platform: "YouTube", score: "91.6K", base: "729 videos · 235K+ top guide", note: "Malayalam breeding & live-feed guides watched across Kerala.", url: BRAND.social.youtube.url },
  ];
  return (
    <section id="testimonials" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24">
      <Reveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div>
          <Kicker>Testimonials</Kicker>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">Rated by hobbyists across India</h2>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-volt/30 bg-volt/10 px-5 py-2.5">
          <span className="text-volt">★★★★★</span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/60">Community loved</span>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {ratings.map((r, i) => (
          <Reveal key={r.platform} delay={i * 110}>
            <a href={r.url} target="_blank" rel="noreferrer" className="block h-full rounded-[28px] border border-white/10 bg-card p-8 text-center transition hover:-translate-y-1.5 hover:border-volt/40">
              <div className="text-volt">★★★★★</div>
              <div className="mt-3 font-display text-5xl font-bold text-white">{r.score}</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-volt">{r.platform} · {r.base}</div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-white/50">{r.note}</p>
              <span className="mt-5 inline-block text-sm font-semibold text-volt">View profile →</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24">
      <Reveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div>
          <Kicker>Community</Kicker>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">Latest from our community</h2>
          <p className="mt-3 max-w-xl text-[15px] text-white/55">Real updates from YouTube, Shorts and Facebook — farm news, courier announcements and breeding moments.</p>
        </div>
        <div className="flex gap-2">
          <a href={BRAND.social.instagram.url} target="_blank" rel="noreferrer" className="rounded-full border border-white/12 px-5 py-2.5 text-[13px] font-semibold text-white transition hover:border-volt/50 hover:text-volt">Instagram · 28.7K+</a>
          <a href={BRAND.social.facebook.url} target="_blank" rel="noreferrer" className="rounded-full border border-white/12 px-5 py-2.5 text-[13px] font-semibold text-white transition hover:border-volt/50 hover:text-volt">Facebook · 28K+</a>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {COMMUNITY_HIGHLIGHTS.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 100}>
            <a href={c.url} target="_blank" rel="noreferrer" className="group flex h-full flex-col rounded-[28px] border border-white/10 bg-card p-7 transition hover:-translate-y-1 hover:border-volt/35">
              <span className="w-fit rounded-full bg-volt/10 px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-volt">{c.platform}</span>
              <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-white group-hover:text-volt">{c.title}</h3>
              <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-white/50">{c.excerpt}</p>
              <span className="mt-5 text-sm font-semibold text-volt">{c.ctaLabel} →</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- contact / footer ---------- */

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24">
      <div className="grid gap-8 overflow-hidden rounded-[32px] border border-white/10 bg-card p-7 sm:p-12 lg:grid-cols-2">
        <Reveal>
          <Kicker>Visit / Contact</Kicker>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl">Ready to add some colour to your tank?</h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/55">Message us on WhatsApp with your selection and delivery pin code — we'll confirm stock, price and dispatch details.</p>
          <div className="mt-8 space-y-3 text-[14.5px] text-white/75">
            <p><span className="text-volt">📍</span> {BRAND.address}</p>
            <p><span className="text-volt">📞</span> <a href={BRAND.primaryPhoneHref} className="hover:text-volt">{BRAND.primaryPhoneDisplay}</a> · <a href={BRAND.secondaryPhoneHref} className="hover:text-volt">{BRAND.secondaryPhoneDisplay}</a></p>
            <p><span className="text-volt">✉️</span> <a href={BRAND.emailHref} className="hover:text-volt">{BRAND.email}</a></p>
            <p className="font-mono text-[12px] text-white/45">🕕 {BRAND.hours} · ⭐ {BRAND.ratings.google} · {BRAND.ratings.justdial}</p>
            <p className="flex flex-wrap gap-2 pt-2">
              <a href={BRAND.googleMapsUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-5 py-2 text-[13px] font-semibold text-white transition hover:border-volt/60 hover:text-volt">Open in Google Maps</a>
              <a href={BRAND.googleBusinessUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-5 py-2 text-[13px] font-semibold text-white transition hover:border-volt/60 hover:text-volt">Google Business Profile</a>
            </p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="rounded-[24px] border border-white/10 bg-[#0b0d0c] p-7 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-white">Quick enquiry</h3>
            <p className="mt-1 font-mono text-[11.5px] text-white/40">Opens WhatsApp with your message ready to send.</p>
            <form onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const msg = `Hello Midhula Farm Hut, I am ${fd.get("name") || ""}. I am interested in ${fd.get("fish") || "your fish varieties"}. My delivery pin code is ${fd.get("pin") || "—"}. Please share availability, price and delivery details.`;
              window.open(buildWhatsAppUrl(msg), "_blank");
            }} className="mt-6 grid gap-3">
              <input name="name" required placeholder="Your name" className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white placeholder:text-white/30 outline-none focus:border-volt/60 focus:ring-2 focus:ring-volt/20" />
              <input name="pin" required placeholder="Delivery pin code" className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white placeholder:text-white/30 outline-none focus:border-volt/60 focus:ring-2 focus:ring-volt/20" />
              <select name="fish" className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white/70 outline-none focus:border-volt/60 [&>option]:bg-[#121413]">
                {FISH_COLLECTION.map((f) => <option key={f.id}>{f.name}</option>)}
                <option>Multiple varieties / General enquiry</option>
              </select>
              <button className="mt-1 flex items-center justify-center gap-2 rounded-full bg-volt py-4 font-bold text-black transition hover:-translate-y-0.5 hover:brightness-110">
                <WaIcon className="h-4 w-4" /> Send via WhatsApp
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 md:flex-row">
        <div className="flex items-center gap-2.5 text-white">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-volt text-black"><Fish className="h-3.5 w-3.5" /></span>
          <span className="font-display text-[16px] font-bold">Midhula Farm Hut</span>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-white/50">
          {NAV.map(([l, h]) => <a key={h} href={h} className="hover:text-volt">{l}</a>)}
        </nav>
        <p className="font-mono text-[11px] text-white/35">© {new Date().getFullYear()} Midhula Farm Hut · Thrissur, Kerala</p>
      </div>
    </footer>
  );
}

/* ---------- app ---------- */

export default function App() {
  const [enquiry, setEnquiry] = useState<FishItem[]>([]);
  const toggleEnquiry = (f: FishItem) =>
    setEnquiry((prev) => (prev.some((e) => e.id === f.id) ? prev.filter((e) => e.id !== f.id) : [...prev, f]));
  const enquiryUrl = useMemo(() => {
    const list = enquiry.map((f, i) => `${i + 1}. ${f.name}`).join("\n");
    return buildWhatsAppUrl(`Hello Midhula Farm Hut, I am interested in:\n${list}\n\nPlease share current availability, price and delivery details.`);
  }, [enquiry]);

  return (
    <div className="min-h-screen bg-[#090a09] font-sans text-white">
      <Navbar enquiryCount={enquiry.length} />
      <Hero />
      <TrustStrip />
      <FishCollection enquiry={enquiry} toggleEnquiry={toggleEnquiry} />
      <Features />
      <Story />
      <Order />
      <Pricing />
      <Guides />
      <Testimonials />
      <Community />
      <Contact />
      <Footer />
      {enquiry.length > 0 && (
        <div className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-full border border-volt/30 bg-[#101211]/95 py-2.5 pl-6 pr-2.5 text-white shadow-[0_10px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          <span className="text-[13.5px] font-medium"><span className="font-bold text-volt">{enquiry.length}</span> {enquiry.length === 1 ? "variety" : "varieties"} in enquiry list</span>
          <div className="flex shrink-0 gap-2">
            <button onClick={() => setEnquiry([])} className="rounded-full px-3 py-2 text-[13px] text-white/50 hover:text-white">Clear</button>
            <a href={enquiryUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-full bg-volt px-5 py-2.5 text-[13.5px] font-bold text-black hover:brightness-110">Send <Arrow className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      )}
    </div>
  );
}
