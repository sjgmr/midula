import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BRAND,
  FISH_COLLECTION,
  DELIVERY_STEPS,
  YOUTUBE_GUIDES,
  COMMUNITY_HIGHLIGHTS,
  buildWhatsAppUrl,
  type FishCategory,
  type FishItem,
} from "./data/farmData";
import { UI_COPY, type Lang } from "./data/translations";
import { CARE_GUIDES, type CareGuide } from "./data/careGuides";
import { ArrowIcon, BagIcon, MenuIcon, WaIcon } from "./components/Icons";
import { ShoppingBagDrawer, type BagItem } from "./components/ShoppingBagDrawer";
import { ProductDetailsModal } from "./components/ProductDetailsModal";
import { CatalogueDrawer } from "./components/CatalogueDrawer";
import { CareArticleModal } from "./components/CareArticleModal";
import { LightboxModal, type GalleryPhoto } from "./components/LightboxModal";

const SITE_URL = "https://midula-one.vercel.app/";
const HERO_VIDEO_SRC = "./hero-video.mp4";
const LOGO_SRC = "./logo.jpg";
const STORY_IMG =
  "https://images.pexels.com/photos/38852348/pexels-photo-38852348.jpeg?auto=compress&cs=tinysrgb&w=1200";
const INTRO_IMG =
  "https://images.pexels.com/photos/2564496/pexels-photo-2564496.jpeg?auto=compress&cs=tinysrgb&w=1200";
const DEFAULT_WA = buildWhatsAppUrl(
  "Hello Midhula Farm Hut, I would like to enquire about ornamental fish availability, prices and delivery details."
);

const PAGES = [
  { id: "page-01", num: "01", label: "Hero" },
  { id: "page-02", num: "02", label: "Intro" },
  { id: "page-03", num: "03", label: "Varieties" },
  { id: "page-04", num: "04", label: "Catalogue" },
  { id: "page-05", num: "05", label: "Featured" },
  { id: "page-06", num: "06", label: "Why Us" },
  { id: "page-07", num: "07", label: "Our Farm" },
  { id: "page-08", num: "08", label: "Gallery" },
  { id: "page-09", num: "09", label: "Order" },
  { id: "page-10", num: "10", label: "Reviews" },
  { id: "page-11", num: "11", label: "Fish Care" },
  { id: "page-12", num: "12", label: "Contact" },
  { id: "page-13", num: "13", label: "Footer" },
] as const;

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
      { threshold: 0.1 }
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

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-volt">
      {children}
    </p>
  );
}

function scrollToPage(pageId: string) {
  const el = document.getElementById(pageId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const snapRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem("mfh-lang") === "ml" ? "ml" : "en";
    } catch {
      return "en";
    }
  });

  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem("mfh-bag");
      if (!saved) return [];
      const parsed = JSON.parse(saved) as { id: string; qty: number }[];
      return parsed
        .map((p) => {
          const fish = FISH_COLLECTION.find((f) => f.id === p.id);
          return fish ? { fish, qty: Math.max(1, p.qty) } : null;
        })
        .filter((item): item is BagItem => Boolean(item));
    } catch {
      return [];
    }
  });

  const [bagOpen, setBagOpen] = useState(false);
  const [catalogueCat, setCatalogueCat] = useState<FishCategory | null>(null);
  const [detailsFish, setDetailsFish] = useState<FishItem | null>(null);
  const [activeGuide, setActiveGuide] = useState<CareGuide | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [selectedFormFish, setSelectedFormFish] = useState<FishItem | null>(FISH_COLLECTION[0]);

  useEffect(() => {
    try {
      localStorage.setItem("mfh-lang", lang);
    } catch {
      /* ignore storage errors */
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "mfh-bag",
        JSON.stringify(bag.map((b) => ({ id: b.fish.id, qty: b.qty })))
      );
    } catch {
      /* ignore storage errors */
    }
  }, [bag]);

  const t = UI_COPY[lang];
  const bagCount = useMemo(() => bag.reduce((s, i) => s + i.qty, 0), [bag]);
  const bagIds = useMemo(() => bag.map((i) => i.fish.id), [bag]);

  const addToBag = (fish: FishItem, qty = 1) => {
    setBag((prev) => {
      const existing = prev.find((i) => i.fish.id === fish.id);
      if (existing) {
        return prev.map((i) => (i.fish.id === fish.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { fish, qty }];
    });
  };

  const updateBagQty = (fishId: string, qty: number) => {
    if (qty <= 0) {
      setBag((prev) => prev.filter((i) => i.fish.id !== fishId));
      return;
    }
    setBag((prev) => prev.map((i) => (i.fish.id === fishId ? { ...i, qty } : i)));
  };

  const removeFromBag = (fishId: string) =>
    setBag((prev) => prev.filter((i) => i.fish.id !== fishId));

  // Track active full-screen section
  useEffect(() => {
    const root = snapRef.current;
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

  // Gentle keyboard navigation when no overlay/input is active
  useEffect(() => {
    const anyOverlay =
      bagOpen || catalogueCat !== null || detailsFish !== null || activeGuide !== null || lightboxIdx !== null;
    if (anyOverlay) return;
    const onKey = (e: KeyboardEvent) => {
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
  }, [activeIndex, bagOpen, catalogueCat, detailsFish, activeGuide, lightboxIdx]);

  const navLinks: [string, string][] = [
    [t.nav.home, "page-01"],
    [t.nav.catalogue, "page-04"],
    [t.nav.farm, "page-07"],
    [t.nav.gallery, "page-08"],
    [t.nav.care, "page-11"],
    [t.nav.contact, "page-12"],
  ];

  const categoriesGrid: { label: string; desc: string; cat: FishCategory; img: string }[] = [
    { label: "Guppies", desc: "Colorful fancy strains & fry", cat: "Guppies", img: FISH_COLLECTION[0].imageSrc },
    { label: "Bettas", desc: "Flowing-fin centerpiece fish", cat: "Bettas & Zebras", img: FISH_COLLECTION[10].imageSrc },
    { label: "Platies", desc: "Hardy livebearers for planted tanks", cat: "Platies", img: FISH_COLLECTION[1].imageSrc },
    { label: "Cichlids", desc: "Polar Blue Parrot & Jewel lines", cat: "Cichlids", img: FISH_COLLECTION[2].imageSrc },
    { label: "Swordtails", desc: "Active tail-sword livebearers", cat: "Swordtails", img: FISH_COLLECTION[3].imageSrc },
    { label: "Shrimp & Crabs", desc: "Moss-grazing freshwater life", cat: "Shrimp", img: FISH_COLLECTION[4].imageSrc },
    { label: "Koi Carp", desc: "Pond & garden ornamental koi", cat: "Monster & Edible Fish", img: FISH_COLLECTION[5].imageSrc },
    { label: "Monster Fish", desc: "Gar, Redtail & food-fish lines", cat: "Monster & Edible Fish", img: FISH_COLLECTION[5].imageSrc },
    { label: "Live Feeds", desc: "Moina culture & Artemia", cat: "Live Food & Feeds", img: FISH_COLLECTION[7].imageSrc },
  ];

  const featuredSpotlight = useMemo(
    () =>
      ["fancy-guppies", "betta-fish", "polar-blue-cichlids"]
        .map((id) => FISH_COLLECTION.find((f) => f.id === id))
        .filter((f): f is FishItem => Boolean(f)),
    []
  );

  const cataloguePreview = useMemo(() => FISH_COLLECTION.slice(0, 4), []);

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

  const whyPoints = [
    { title: "Carefully selected ornamental fish", desc: "Stock inspected before packing and dispatch." },
    { title: "Farm-related experience", desc: "Breeding ornamental and edible fish in Thrissur." },
    { title: "Quality-conscious handling", desc: "Clean farm water and calm preparation." },
    { title: "Packaging arrangements", desc: "Oxygen-packed bags for safe live transit." },
    { title: "Customer assistance", desc: "Direct guidance and photos on WhatsApp." },
    { title: "Shipping support", desc: "Kerala & All-India courier coordination." },
  ];

  const handleOrderForm = (fish: FishItem) => {
    setSelectedFormFish(fish);
    scrollToPage("page-12");
  };

  return (
    <div className="h-[100svh] overflow-hidden bg-[#090B09] text-[#F1F4EE]">
      {/* Fixed Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-[#090B09]/76 backdrop-blur-xl">
        <div className="site-container flex h-16 items-center justify-between gap-4">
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
              className="h-9 w-9 rounded-full object-cover ring-1 ring-line"
            />
            <div>
              <div className="font-display text-[15px] font-bold leading-none text-[#F1F4EE]">
                Midhula Farm Hut
              </div>
              <div className="mt-0.5 hidden text-[10px] text-[#A5ADA2] sm:block">{t.brandSub}</div>
            </div>
          </button>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary navigation">
            {navLinks.map(([label, id]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToPage(id)}
                className={`cursor-pointer whitespace-nowrap text-[13px] font-medium transition ${
                  PAGES[activeIndex].id === id
                    ? "text-volt"
                    : "text-[#A5ADA2] hover:text-[#F1F4EE]"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => setLang((l) => (l === "en" ? "ml" : "en"))}
              aria-label="Toggle language"
              className="cursor-pointer rounded-full border border-line bg-[#121712] px-3 py-1.5 text-[11.5px] font-semibold text-[#F1F4EE] transition hover:border-volt/60"
            >
              {lang === "en" ? "മലയാളം" : "EN"}
            </button>

            {/* Shopping Bag */}
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label={`${t.bag} (${bagCount})`}
              className="relative flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-[#121712] px-3 py-1.5 text-[12.5px] font-medium text-[#F1F4EE] transition hover:border-volt/60"
            >
              <BagIcon className="h-4 w-4" />
              <span className="hidden sm:inline">{t.bag}</span>
              {bagCount > 0 && (
                <span className="grid h-4.5 min-w-[18px] place-items-center rounded-full bg-volt px-1 text-[10px] font-bold text-[#090B09]">
                  {bagCount}
                </span>
              )}
            </button>

            <a
              href={DEFAULT_WA}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-volt px-4 py-1.5 text-[12.5px] font-bold text-[#090B09] transition hover:brightness-110 sm:flex"
            >
              <WaIcon className="h-3.5 w-3.5" /> {t.whatsapp}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-[#121712] text-[#F1F4EE] xl:hidden"
            >
              <MenuIcon className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-line bg-[#121712] p-4 xl:hidden">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {navLinks.map(([label, id]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    scrollToPage(id);
                  }}
                  className="cursor-pointer rounded-xl px-3 py-2 text-left text-[13.5px] font-medium text-[#F1F4EE] hover:bg-[#191F19]"
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setCatalogueCat("All");
              }}
              className="mt-3 w-full cursor-pointer rounded-full bg-volt py-2.5 text-[13.5px] font-bold text-[#090B09]"
            >
              {t.varieties.viewAll}
            </button>
          </div>
        )}
      </header>

      {/* Right-Side Vertical Section Progress Indicator (desktop) */}
      <aside
        aria-label="Section navigation"
        className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 lg:flex xl:right-5"
      >
        <div className="rounded-full border border-line bg-[#090B09]/80 px-2.5 py-0.5 text-[10px] font-semibold text-volt backdrop-blur">
          {PAGES[activeIndex].num}/{PAGES.length}
        </div>
        <div className="flex flex-col items-end gap-1.5 rounded-full border border-line bg-[#090B09]/70 px-1.5 py-2 backdrop-blur">
          {PAGES.map((p, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToPage(p.id)}
                aria-label={`${p.num} ${p.label}`}
                className="group flex cursor-pointer items-center gap-2"
              >
                <span
                  className={`hidden text-[9.5px] font-medium transition xl:inline ${
                    active ? "text-volt" : "text-[#788176] opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {p.label}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    active ? "h-4 w-1.5 bg-volt" : "h-1.5 w-1.5 bg-[#788176]/50 group-hover:bg-[#F1F4EE]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* Native Full-Screen Scroll-Snap Container */}
      <main ref={snapRef} className="snap-container">
        {/* PAGE 01 – CINEMATIC HERO */}
        <section id="page-01" className="snap-page snap-page-hero bg-[#090B09]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <video
              src={HERO_VIDEO_SRC}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="Midhula Farm Hut ornamental fish"
              className="hero-video-frame h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B09]/92 via-[#090B09]/30 to-[#090B09]/45" />
          </div>

          <div className="site-container relative z-10 flex min-h-[100svh] flex-col justify-end pt-24 pb-10 sm:pb-14">
            <div className="max-w-3xl">
              <Reveal>
                <Eyebrow>{t.hero.eyebrow}</Eyebrow>
              </Reveal>
              <Reveal delay={70}>
                <h1 className="hero-text-shadow mt-3 font-display text-[clamp(2.4rem,6vw,5.1rem)] font-extrabold leading-[0.98] tracking-tight text-[#F1F4EE]">
                  {t.hero.line1}
                  <br />
                  <span className="text-volt">{t.hero.line2}</span>
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="hero-text-shadow mt-4 max-w-xl text-[clamp(0.96rem,1.25vw,1.1rem)] leading-relaxed text-[#F1F4EE]/88">
                  {t.hero.desc}
                </p>
              </Reveal>
              <Reveal delay={200}>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToPage("page-03")}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-volt px-6 py-3 text-[14px] font-bold text-[#090B09] transition hover:brightness-110"
                  >
                    {t.hero.ctaPrimary} <ArrowIcon className="h-4 w-4" />
                  </button>
                  <a
                    href={DEFAULT_WA}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#090B09]/45 px-6 py-3 text-[14px] font-semibold text-[#F1F4EE] backdrop-blur-md transition hover:border-volt hover:text-volt"
                  >
                    <WaIcon className="h-4 w-4" /> {t.hero.ctaSecondary}
                  </a>
                </div>
              </Reveal>
              <Reveal delay={260}>
                <div className="hero-text-shadow mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] font-medium text-[#A5ADA2]">
                  <span>• {t.hero.trust1}</span>
                  <span>• {t.hero.trust2}</span>
                  <span>• {t.hero.trust3}</span>
                </div>
              </Reveal>
            </div>
            <button
              type="button"
              onClick={() => scrollToPage("page-02")}
              className="scroll-cue mt-8 flex w-fit cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A5ADA2] hover:text-volt"
            >
              {t.hero.scroll} ↓
            </button>
          </div>
        </section>

        {/* PAGE 02 – BRAND INTRODUCTION */}
        <section id="page-02" className="snap-page bg-[#121712]">
          <div className="site-container">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <Reveal>
                <div className="overflow-hidden rounded-[24px] border border-line">
                  <img
                    src={INTRO_IMG}
                    alt="Ornamental betta fish close-up"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <Eyebrow>{t.intro.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.04] tracking-tight text-[#F1F4EE]">
                    {t.intro.title1}
                    <br />
                    <span className="text-[#A5ADA2]">{t.intro.title2}</span>
                  </h2>
                  <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#A5ADA2]">
                    {t.intro.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToPage("page-07")}
                    className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-[#191F19] px-6 py-3 text-[13.5px] font-semibold text-[#F1F4EE] transition hover:border-volt hover:text-volt"
                  >
                    {t.intro.cta} <ArrowIcon className="h-4 w-4" />
                  </button>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 03 – EXPLORE FISH VARIETIES */}
        <section id="page-03" className="snap-page bg-[#090B09]">
          <div className="site-container">
            <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>{t.varieties.eyebrow}</Eyebrow>
                <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold tracking-tight text-[#F1F4EE]">
                  {t.varieties.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCatalogueCat("All")}
                className="w-fit cursor-pointer rounded-full bg-volt px-5 py-2.5 text-[13px] font-bold text-[#090B09]"
              >
                {t.varieties.viewAll}
              </button>
            </Reveal>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
              {categoriesGrid.map((c, i) => (
                <Reveal key={c.label} delay={(i % 3) * 45}>
                  <button
                    type="button"
                    onClick={() => setCatalogueCat(c.cat)}
                    className="group relative block w-full cursor-pointer overflow-hidden rounded-[18px] border border-line bg-[#191F19] text-left transition hover:border-volt/50"
                  >
                    <img
                      src={c.img}
                      alt={c.label}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090B09]/92 via-[#090B09]/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-[15px] font-bold text-[#F1F4EE] sm:text-[17px]">
                          {c.label}
                        </span>
                        <span className="text-[11px] font-semibold text-volt">
                          {t.varieties.explore} →
                        </span>
                      </div>
                      <p className="mt-0.5 hidden text-[11.5px] text-[#A5ADA2] sm:block">{c.desc}</p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 04 – PREMIUM FISH CATALOGUE PREVIEW */}
        <section id="page-04" className="snap-page bg-[#121712]">
          <div className="site-container">
            <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>{t.catalogue.eyebrow}</Eyebrow>
                <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold tracking-tight text-[#F1F4EE]">
                  {t.catalogue.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCatalogueCat("All")}
                className="w-fit cursor-pointer rounded-full bg-[#F1F4EE] px-5 py-2.5 text-[13px] font-bold text-[#090B09] hover:bg-volt"
              >
                {t.featured.openFull} ({FISH_COLLECTION.length})
              </button>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cataloguePreview.map((fish, i) => {
                const inBag = bagIds.includes(fish.id);
                return (
                  <Reveal key={fish.id} delay={i * 55}>
                    <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-[#191F19] transition hover:border-volt/45">
                      <img
                        src={fish.imageSrc}
                        alt={fish.imageAlt}
                        loading="lazy"
                        onClick={() => setDetailsFish(fish)}
                        className="aspect-[16/10] w-full cursor-pointer object-cover"
                      />
                      <div className="flex flex-1 flex-col p-4">
                        <span className="text-[11px] font-medium text-[#A5ADA2]">
                          {fish.category}
                        </span>
                        <h3 className="mt-1 font-display text-[17px] font-bold text-[#F1F4EE]">
                          {fish.name}
                        </h3>
                        <div className="mt-2.5 flex items-center justify-between text-[11.5px]">
                          <span className="font-semibold text-[#F1F4EE]">
                            {t.catalogue.askPrice}
                          </span>
                          <span className="text-volt">{t.catalogue.confirmStatus}</span>
                        </div>
                        <div className="mt-auto flex gap-2 pt-4">
                          <button
                            type="button"
                            onClick={() => setDetailsFish(fish)}
                            className="flex-1 cursor-pointer rounded-full border border-line py-2 text-[12.5px] font-semibold text-[#F1F4EE] hover:border-volt hover:text-volt"
                          >
                            {t.catalogue.viewDetails}
                          </button>
                          <button
                            type="button"
                            onClick={() => addToBag(fish, 1)}
                            className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-bold ${
                              inBag
                                ? "bg-[#F1F4EE] text-[#090B09]"
                                : "bg-volt text-[#090B09]"
                            }`}
                          >
                            {inBag ? "✓" : "+"}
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

        {/* PAGE 05 – FEATURED FISH EXPERIENCE */}
        <section id="page-05" className="snap-page bg-[#090B09]">
          <div className="site-container">
            <Reveal>
              <Eyebrow>{t.featured.eyebrow}</Eyebrow>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold tracking-tight text-[#F1F4EE]">
                {t.featured.title}
              </h2>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {featuredSpotlight.map((fish, i) => (
                <Reveal key={fish.id} delay={i * 75}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-[#191F19]">
                    <img
                      src={fish.imageSrc}
                      alt={fish.imageAlt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-volt">
                        {fish.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#F1F4EE]">
                        {fish.name}
                      </h3>
                      <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[#A5ADA2]">
                        {fish.shortDescription}
                      </p>
                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailsFish(fish)}
                          className="flex-1 cursor-pointer rounded-full border border-line py-2.5 text-[13px] font-semibold text-[#F1F4EE] hover:border-volt"
                        >
                          {t.featured.viewProduct}
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Midhula Farm Hut, I am interested in ${fish.name}.\nLink: ${SITE_URL}#fish-${fish.id}`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-volt py-2.5 text-[13px] font-bold text-[#090B09]"
                        >
                          <WaIcon className="h-3.5 w-3.5" /> {t.catalogue.enquire}
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 06 – WHY CHOOSE MIDHULA */}
        <section id="page-06" className="snap-page bg-[#121712]">
          <div className="site-container">
            <Reveal>
              <Eyebrow>{t.why.eyebrow}</Eyebrow>
              <h2 className="mt-2 max-w-2xl font-display text-[clamp(1.9rem,4vw,3.3rem)] font-bold tracking-tight text-[#F1F4EE]">
                {t.why.title}
              </h2>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {whyPoints.map((p, i) => (
                <Reveal key={p.title} delay={i * 50}>
                  <div className="rounded-[20px] border border-line bg-[#191F19] p-6">
                    <span className="text-[12px] font-bold text-volt">0{i + 1}</span>
                    <h3 className="mt-3 font-display text-[18px] font-bold text-[#F1F4EE]">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#A5ADA2]">{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 07 – OUR FARM */}
        <section id="page-07" className="snap-page bg-[#090B09]">
          <div className="site-container">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div>
                <Reveal>
                  <Eyebrow>{t.farm.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-tight text-[#F1F4EE]">
                    {t.farm.title}
                  </h2>
                  <blockquote className="mt-5 border-l-2 border-volt pl-4 font-display text-[18px] leading-relaxed text-[#F1F4EE]/90">
                    “{BRAND.storyQuote}”
                  </blockquote>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-[#A5ADA2]">
                    Operating from {BRAND.shortLocation} — sharing real updates, breeding setups and
                    care guidance directly with the aquarium community.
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
                      className="rounded-full border border-line px-5 py-2.5 text-[13.5px] font-semibold text-[#F1F4EE] hover:border-volt"
                    >
                      {BRAND.founderHandle}
                    </a>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={100}>
                <div className="overflow-hidden rounded-[24px] border border-line">
                  <img
                    src={STORY_IMG}
                    alt="Midhula Farm Hut aquarium tank"
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* PAGE 08 – CINEMATIC FARM GALLERY */}
        <section id="page-08" className="snap-page bg-[#121712]">
          <div className="site-container">
            <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>{t.gallery.eyebrow}</Eyebrow>
                <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold tracking-tight text-[#F1F4EE]">
                  {t.gallery.title}
                </h2>
              </div>
              <a
                href={BRAND.social.youtube.url}
                target="_blank"
                rel="noreferrer"
                className="w-fit rounded-full border border-line bg-[#191F19] px-5 py-2.5 text-[13px] font-semibold text-[#F1F4EE] hover:border-volt"
              >
                YouTube · 729 Videos ↗
              </a>
            </Reveal>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
              {galleryPhotos.map((photo, idx) => (
                <Reveal key={photo.title} delay={(idx % 3) * 55}>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group relative block w-full cursor-pointer overflow-hidden rounded-[18px] border border-line bg-[#191F19] text-left"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090B09]/85 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-volt">
                        {photo.tag}
                      </span>
                      <p className="line-clamp-1 font-display text-[13.5px] font-bold text-[#F1F4EE]">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 09 – HOW TO ORDER */}
        <section id="page-09" className="snap-page bg-[#090B09]">
          <div className="site-container">
            <Reveal>
              <Eyebrow>{t.order.eyebrow}</Eyebrow>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.3rem)] font-bold tracking-tight text-[#F1F4EE]">
                {t.order.title}
              </h2>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
              {DELIVERY_STEPS.map((s, i) => (
                <Reveal key={s.stepNumber} delay={i * 70}>
                  <div className="rounded-[22px] border border-line bg-[#121712] p-7">
                    <span className="font-display text-5xl font-bold text-volt/35">
                      {s.stepNumber}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#F1F4EE]">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#A5ADA2]">
                      {s.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-line bg-[#121712] p-5 sm:flex-row sm:items-center sm:p-6">
              <p className="max-w-3xl text-[13.5px] leading-relaxed text-[#A5ADA2]">
                {BRAND.shippingNote}
              </p>
              <a
                href={DEFAULT_WA}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-volt px-6 py-3 text-[13.5px] font-bold text-[#090B09]"
              >
                <WaIcon className="h-4 w-4" /> {t.order.cta}
              </a>
            </div>
          </div>
        </section>

        {/* PAGE 10 – CUSTOMER TRUST */}
        <section id="page-10" className="snap-page bg-[#121712]">
          <div className="site-container">
            <Reveal className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <Eyebrow>{t.trust.eyebrow}</Eyebrow>
                <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.3rem)] font-bold tracking-tight text-[#F1F4EE]">
                  {t.trust.title}
                </h2>
              </div>
              <p className="max-w-md text-[13.5px] text-[#A5ADA2]">{t.trust.note}</p>
            </Reveal>

            <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { label: "Google", val: "4.7/5", sub: "120 reviews", url: BRAND.googleBusinessUrl },
                { label: "Justdial", val: "4.6/5", sub: "121 ratings", url: BRAND.googleMapsUrl },
                { label: "YouTube", val: "91.6K", sub: "729 videos", url: BRAND.social.youtube.url },
                { label: "Instagram", val: "28.7K+", sub: "1,591 posts", url: BRAND.social.instagram.url },
              ].map((s, i) => (
                <Reveal key={s.label} delay={i * 55}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-[20px] border border-line bg-[#191F19] p-6 transition hover:border-volt/50"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-volt">
                      {s.label}
                    </div>
                    <div className="mt-2 font-display text-3xl font-bold text-[#F1F4EE] sm:text-4xl">
                      {s.val}
                    </div>
                    <div className="mt-1 text-[12.5px] text-[#A5ADA2]">{s.sub} ↗</div>
                  </a>
                </Reveal>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {COMMUNITY_HIGHLIGHTS.slice(0, 3).map((c) => (
                <a
                  key={c.id}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col rounded-[20px] border border-line bg-[#191F19] p-5 transition hover:border-volt/40"
                >
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-volt">
                    {c.platform}
                  </span>
                  <h3 className="mt-2 font-display text-[16.5px] font-bold text-[#F1F4EE]">
                    {c.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[13px] text-[#A5ADA2]">{c.excerpt}</p>
                  <span className="mt-3 text-[12.5px] font-semibold text-volt">
                    {c.ctaLabel} →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 11 – FISH CARE & EDUCATION */}
        <section id="page-11" className="snap-page bg-[#090B09]">
          <div className="site-container">
            <Reveal>
              <Eyebrow>{t.care.eyebrow}</Eyebrow>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.3rem)] font-bold tracking-tight text-[#F1F4EE]">
                {t.care.title}
              </h2>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CARE_GUIDES.map((g, i) => (
                <Reveal key={g.id} delay={(i % 3) * 55}>
                  <button
                    type="button"
                    onClick={() => setActiveGuide(g)}
                    className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[20px] border border-line bg-[#121712] text-left transition hover:border-volt/45"
                  >
                    <img
                      src={g.image}
                      alt={g.title}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="flex flex-1 flex-col p-4">
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-volt">
                        {g.category} · {g.readTime}
                      </span>
                      <h3 className="mt-1.5 font-display text-[17px] font-bold text-[#F1F4EE] group-hover:text-volt">
                        {g.title}
                      </h3>
                      <p className="mt-1.5 flex-1 text-[13px] text-[#A5ADA2]">{g.summary}</p>
                      <span className="mt-3 text-[12.5px] font-semibold text-volt">
                        {t.care.read} →
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PAGE 12 – CONTACT & LOCATION */}
        <section id="page-12" className="snap-page bg-[#121712]">
          <div className="site-container">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <Reveal>
                <Eyebrow>{t.contact.eyebrow}</Eyebrow>
                <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-bold tracking-tight text-[#F1F4EE]">
                  {t.contact.title}
                </h2>
                <div className="mt-5 space-y-2.5 text-[14.5px] text-[#F1F4EE]/88">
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
                  <p className="text-[13px] text-[#A5ADA2]">{BRAND.hours}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={BRAND.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-[#191F19] px-5 py-2.5 text-[13px] font-semibold text-[#F1F4EE] hover:border-volt"
                  >
                    Google Maps ↗
                  </a>
                  <a
                    href={BRAND.social.instagram.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-[#191F19] px-5 py-2.5 text-[13px] font-semibold text-[#F1F4EE] hover:border-volt"
                  >
                    Instagram ↗
                  </a>
                  <a
                    href={BRAND.social.youtube.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-[#191F19] px-5 py-2.5 text-[13px] font-semibold text-[#F1F4EE] hover:border-volt"
                  >
                    YouTube ↗
                  </a>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <div className="rounded-[24px] border border-line bg-[#191F19] p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-[#F1F4EE]">
                    {t.contact.formTitle}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#A5ADA2]">{t.contact.formSub}</p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const fd = new FormData(e.currentTarget);
                      const fishName = selectedFormFish
                        ? selectedFormFish.name
                        : "Multiple varieties / General enquiry";
                      const linkLine = selectedFormFish
                        ? `\nProduct link: ${SITE_URL}#fish-${selectedFormFish.id}`
                        : "";
                      const msg = `Hello Midhula Farm Hut, I am ${fd.get("name") || ""}.\nInterested in: ${fishName}${linkLine}\nDelivery pin code: ${fd.get("pin") || "—"}\nPlease share live availability, price and courier details.`;
                      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
                    }}
                    className="mt-5 grid gap-3"
                  >
                    <input
                      name="name"
                      required
                      placeholder={t.contact.namePlaceholder}
                      className="rounded-xl border border-line bg-[#121712] px-4 py-3 text-[#F1F4EE] placeholder:text-[#788176] outline-none focus:border-volt"
                    />
                    <input
                      name="pin"
                      required
                      placeholder={t.contact.pinPlaceholder}
                      className="rounded-xl border border-line bg-[#121712] px-4 py-3 text-[#F1F4EE] placeholder:text-[#788176] outline-none focus:border-volt"
                    />
                    <select
                      name="fish"
                      value={selectedFormFish ? selectedFormFish.id : "general"}
                      onChange={(e) =>
                        setSelectedFormFish(
                          FISH_COLLECTION.find((f) => f.id === e.target.value) ?? null
                        )
                      }
                      className="rounded-xl border border-line bg-[#121712] px-4 py-3 text-[#F1F4EE] outline-none focus:border-volt"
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
                      className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-volt py-3.5 text-[14px] font-bold text-[#090B09] hover:brightness-110"
                    >
                      <WaIcon className="h-4 w-4" /> {t.contact.sendBtn}
                    </button>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* PAGE 13 – FINAL FOOTER EXPERIENCE */}
        <footer id="page-13" className="snap-page bg-[#090B09]">
          <div className="site-container flex flex-1 flex-col justify-between">
            <div className="my-auto max-w-4xl py-8">
              <div className="flex items-center gap-3">
                <img
                  src={LOGO_SRC}
                  alt="Midhula Farm Hut logo"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover ring-1 ring-line"
                />
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-volt">
                  Midhula Farm Hut
                </span>
              </div>
              <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-extrabold leading-[1.0] tracking-tight text-[#F1F4EE]">
                {t.footer.title}
              </h2>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#A5ADA2]">
                {t.footer.desc}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setCatalogueCat("All")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-volt px-7 py-3.5 text-[14.5px] font-bold text-[#090B09]"
                >
                  {t.footer.ctaPrimary} <ArrowIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToPage("page-12")}
                  className="cursor-pointer rounded-full border border-line bg-[#191F19] px-7 py-3.5 text-[14.5px] font-semibold text-[#F1F4EE] hover:border-volt"
                >
                  {t.footer.ctaSecondary}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-line pt-6 text-[13px] text-[#A5ADA2] sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {navLinks.map(([label, id]) => (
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
              <span className="text-[12px] text-[#788176]">
                © {new Date().getFullYear()} Midhula Farm Hut · {BRAND.shortLocation}
              </span>
            </div>
          </div>
        </footer>
      </main>

      {/* Modals & Drawers */}
      {bagOpen && (
        <ShoppingBagDrawer
          lang={lang}
          items={bag}
          onUpdateQty={updateBagQty}
          onRemove={removeFromBag}
          onClear={() => setBag([])}
          onClose={() => setBagOpen(false)}
        />
      )}

      {catalogueCat !== null && (
        <CatalogueDrawer
          lang={lang}
          initialCategory={catalogueCat}
          bagIds={bagIds}
          onAddToBag={addToBag}
          onSelectDetails={(f) => setDetailsFish(f)}
          onClose={() => setCatalogueCat(null)}
        />
      )}

      {detailsFish && (
        <ProductDetailsModal
          lang={lang}
          fish={detailsFish}
          onAddToBag={addToBag}
          onOrderForm={handleOrderForm}
          onClose={() => setDetailsFish(null)}
        />
      )}

      {activeGuide && (
        <CareArticleModal guide={activeGuide} onClose={() => setActiveGuide(null)} />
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
