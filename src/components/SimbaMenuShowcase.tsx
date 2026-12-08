import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ABOUT_PAGE_QUOTES,
  BRANDS_LIST,
  HERO_SHOWCASE_BRANDS,
  REFERENCE_EDITORIAL_PILLARS,
  SITE_INFO,
  type BrandEntry,
  type BrandFilter,
  type PageRoute,
} from '../data/simbaOriginalData';
import {
  LUX_EASE,
  SimbaLogoMark,
  SplitTextReveal,
} from './motion/MotionPrimitives';

const MENU_FILTERS: BrandFilter[] = [
  'All',
  'Spirits',
  'Vodka',
  'Gin',
  'Alcoholic Beverages',
];

const FEATHER_MASK =
  'radial-gradient(ellipse 46% 48% at 50% 50%, #000 44%, rgba(0,0,0,0.72) 66%, rgba(0,0,0,0.2) 86%, transparent 99%)';

interface SimbaMenuShowcaseProps {
  onSelectHeroBrand: (heroIndex: number) => void;
  onNavigate: (page: PageRoute) => void;
  activeHeroBrandId?: string;
}

export const SimbaMenuShowcase: React.FC<SimbaMenuShowcaseProps> = ({
  onSelectHeroBrand,
  onNavigate,
  activeHeroBrandId,
}) => {
  const [activeFilter, setActiveFilter] = useState<BrandFilter>('All');
  const [modalBrand, setModalBrand] = useState<BrandEntry | null>(null);
  const [modalFormatIdx, setModalFormatIdx] = useState(0);
  const [focusedBrandIdx, setFocusedBrandIdx] = useState(0);

  // Dynamic measurements for scroll-linked horizontal exhibition
  const exhibitionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const craftRef = useRef<HTMLElement>(null);
  const marqueeStripRef = useRef<HTMLDivElement>(null);

  const [maxTravelPx, setMaxTravelPx] = useState(1400);

  const filteredBrands =
    activeFilter === 'All'
      ? BRANDS_LIST
      : BRANDS_LIST.filter((b) => b.category === activeFilter);

  useEffect(() => {
    setModalFormatIdx(0);
  }, [modalBrand]);

  useEffect(() => {
    setFocusedBrandIdx(0);
  }, [activeFilter]);

  // Measure horizontal scroll distance whenever viewport resizes or filter changes
  useLayoutEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !railRef.current) return;
      const overflow =
        railRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxTravelPx(Math.max(0, overflow + 48));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (railRef.current) ro.observe(railRef.current);
    return () => ro.disconnect();
  }, [filteredBrands.length]);

  const { scrollYProgress } = useScroll({
    target: exhibitionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTravelPx]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (filteredBrands.length <= 1) {
      setFocusedBrandIdx(0);
      return;
    }
    const next = Math.min(
      filteredBrands.length - 1,
      Math.max(0, Math.round(v * (filteredBrands.length - 1)))
    );
    setFocusedBrandIdx(next);
  });

  const { scrollYProgress: marqueeProgress } = useScroll({
    target: marqueeStripRef,
    offset: ['start end', 'end start'],
  });
  const scrollShift = useTransform(marqueeProgress, [0, 1], ['0%', '-12%']);

  // Staggered parallax depths for the 3 craft pillars
  const { scrollYProgress: craftProgress } = useScroll({
    target: craftRef,
    offset: ['start end', 'end start'],
  });
  const pillarOffsetLeft = useTransform(craftProgress, [0, 1], [24, -24]);
  const pillarOffsetCenter = useTransform(craftProgress, [0, 1], [-14, 14]);
  const pillarOffsetRight = useTransform(craftProgress, [0, 1], [32, -28]);
  const pillarOffsets = [pillarOffsetLeft, pillarOffsetCenter, pillarOffsetRight];

  const jumpToCard = (idx: number) => {
    const clamped = Math.max(0, Math.min(filteredBrands.length - 1, idx));
    setFocusedBrandIdx(clamped);
    if (!exhibitionRef.current) return;
    const rect = exhibitionRef.current.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    const scrollableSpan =
      exhibitionRef.current.offsetHeight - window.innerHeight;
    if (scrollableSpan <= 0) return;
    const ratio =
      filteredBrands.length > 1 ? clamped / (filteredBrands.length - 1) : 0;
    window.scrollTo({
      top: absTop + scrollableSpan * ratio,
      behavior: 'smooth',
    });
  };

  const handleOpenInHero = (e: React.MouseEvent, brand: BrandEntry) => {
    e.stopPropagation();
    const heroIdx = HERO_SHOWCASE_BRANDS.findIndex((b) => b.id === brand.id);
    if (heroIdx >= 0) {
      onSelectHeroBrand(heroIdx);
      document
        .getElementById('showcase-hero')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const selectFilter = (cat: BrandFilter) => {
    setActiveFilter(cat);
    if (exhibitionRef.current) {
      const top = exhibitionRef.current.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top) {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const tickerNames = HERO_SHOWCASE_BRANDS.map((b) => b.name.toUpperCase());

  // Total vertical height proportional to card count so filtered tabs never leave long empty scroll
  const desktopSectionHeight =
    maxTravelPx > 40 ? `calc(100vh + ${Math.round(maxTravelPx * 0.78)}px)` : 'auto';

  const renderBrandSlideCard = (
    brand: BrandEntry,
    idx: number,
    isFocused: boolean
  ) => {
    const isHeroActive = activeHeroBrandId === brand.id;
    return (
      <motion.article
        layout
        key={brand.id}
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{
          opacity: 1,
          y: [0, -6, 0],
          scale: isFocused ? 1.02 : 0.985,
        }}
        exit={{ opacity: 0, scale: 0.94 }}
        whileHover={{ y: -10, scale: 1.025 }}
        transition={{
          opacity: { duration: 0.45, ease: LUX_EASE },
          scale: { duration: 0.45, ease: LUX_EASE },
          y: {
            duration: 5 + (idx % 4) * 0.65,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: idx * 0.25,
          },
        }}
        onClick={() => setModalBrand(brand)}
        className={`group relative shrink-0 w-[82vw] sm:w-[340px] lg:w-[355px] flex flex-col justify-between overflow-hidden rounded-[30px] p-6 sm:p-7 text-white cursor-pointer border transition-all duration-500 ${
          isFocused || isHeroActive
            ? 'border-[#F5C419]/80 shadow-[0_28px_70px_rgba(20,21,23,0.28)]'
            : 'border-white/15 shadow-[0_20px_50px_rgba(20,21,23,0.16)]'
        } ${brand.cardBgClass}`}
      >
        {/* Subtle Clipped Watermark Inside Card Artwork */}
        <div
          aria-hidden
          className="pointer-events-none select-none absolute left-1/2 top-16 -translate-x-1/2 font-condensed font-extrabold text-[4.5rem] leading-none uppercase tracking-tight text-white/[0.06] whitespace-nowrap"
        >
          {brand.watermark}
        </div>

        {/* Clean Single-Line Top Overline */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5C419] whitespace-nowrap">
            <span>{brand.index}</span>
            <span className="text-white/35">/</span>
            <span className="text-white/85">{brand.category}</span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/70 truncate max-w-[145px]">
            {brand.abvLabel}
          </span>
        </div>

        {/* Borderless Radial-Feathered Studio Bottle Stage (No Nested Image Box, No Cluttered Pills) */}
        <div className="relative z-10 my-2 h-[225px] lg:h-[265px] w-full flex items-center justify-center">
          {brand.imageMissing ? (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <SimbaLogoMark size={86} />
              <span className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5C419]">
                Official SBL Brand
              </span>
              <span className="mt-1.5 text-xs text-white/65 max-w-[200px] leading-snug">
                Bottle packaging photo pending archive upload
              </span>
            </div>
          ) : (
            <div
              className="relative h-full w-full flex items-center justify-center overflow-hidden"
              style={{
                WebkitMaskImage: FEATHER_MASK,
                maskImage: FEATHER_MASK,
              }}
            >
              <motion.img
                src={brand.image}
                alt={`${brand.name} — authentic Simba Beverages product photograph`}
                animate={{ scale: [0.97, 1.03, 0.97] }}
                transition={{
                  duration: 9 + (idx % 3) * 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.35,
                }}
                className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
              />
            </div>
          )}
        </div>

        {/* Clean Uncluttered Typography & Single-Line Links */}
        <div className="relative z-10 pt-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5C419] truncate">
            {brand.subhead}
          </p>
          <h3 className="mt-1 text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-white">
            <span className="font-serif italic font-normal pr-1.5 text-white/95">
              {brand.serifTitle}
            </span>
            <span>{brand.boldTitle}</span>
          </h3>
          <p className="mt-2 text-xs sm:text-[13px] text-white/75 leading-relaxed line-clamp-2 min-h-[2.6em]">
            {brand.description}
          </p>

          <div className="mt-4 pt-3.5 border-t border-white/12 flex items-center justify-between gap-3">
            {brand.featuredInHero ? (
              <button
                type="button"
                onClick={(e) => handleOpenInHero(e, brand)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#141517] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] hover:bg-[#F5C419] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Stage in Hero</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 whitespace-nowrap">
                SBL Portfolio
              </span>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setModalBrand(brand);
              }}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/85 hover:text-[#F5C419] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Details</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <div id="brands" className="relative overflow-x-clip">
      {/* ================================================================
          SECTION 1: SCROLL-DRIVEN HORIZONTAL BRAND EXHIBITION ("OUR BRANDS")
         ================================================================ */}
      <section className="bg-[#F7F4ED] text-[#141517]">
        {/* DESKTOP (md+): Pinned Scroll-Linked Horizontal Showcase */}
        <div
          ref={exhibitionRef}
          style={{ minHeight: desktopSectionHeight }}
          className="hidden md:block relative"
        >
          <div className="sticky top-0 min-h-screen flex flex-col justify-between overflow-hidden pt-20 pb-8 px-6 lg:px-12">
            {/* Editorial Header + Filters */}
            <div className="mx-auto max-w-[1400px] w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-5 border-b border-[#141517]/12">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-2 w-2 rounded-full bg-[#E59216]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#141517]/65">
                    Scroll To Glide Portfolio · Original Photography
                  </span>
                </div>

                <SplitTextReveal
                  as="h2"
                  lines={[
                    { text: 'OUR BRANDS' },
                    { text: 'The Simba collection', serifItalic: true, accent: true },
                  ]}
                  className="font-condensed text-4xl lg:text-5xl xl:text-[4rem] font-extrabold uppercase tracking-[-0.02em] text-[#141517]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
                <div
                  className="flex flex-wrap gap-1.5"
                  role="tablist"
                  aria-label="Filter Simba brands by category"
                >
                  {MENU_FILTERS.map((cat) => {
                    const active = activeFilter === cat;
                    const count =
                      cat === 'All'
                        ? BRANDS_LIST.length
                        : BRANDS_LIST.filter((b) => b.category === cat).length;

                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => selectFilter(cat)}
                        className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          active
                            ? 'text-white'
                            : 'bg-[#EDE7DA] text-[#141517]/75 hover:bg-[#141517]/10 hover:text-[#141517]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="simba-menu-filter-pill"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-[#141517]"
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                          <span>{cat}</span>
                          <span
                            className={
                              active ? 'text-[#F5C419]' : 'text-[#141517]/45'
                            }
                          >
                            {count}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Horizontal Gliding Stage Track with Soft Edge Fades */}
            <div ref={viewportRef} className="relative my-auto w-full overflow-hidden py-3">
              <div
                aria-hidden
                className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-[#F7F4ED] to-transparent"
              />
              <motion.div
                ref={railRef}
                style={{ x: trackX }}
                className={`mx-auto max-w-[1400px] flex items-stretch gap-6 lg:gap-7 will-change-transform ${
                  maxTravelPx <= 40 ? 'justify-center' : ''
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {filteredBrands.map((brand, idx) =>
                    renderBrandSlideCard(brand, idx, idx === focusedBrandIdx)
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Clean Bottom Scroll Scrubber & Prev/Next Quick Jump */}
            <div className="mx-auto max-w-[1400px] w-full pt-2 space-y-3">
              <div className="h-[2px] w-full bg-[#141517]/12 overflow-hidden rounded-full">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-full origin-left bg-[#E59216]"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#141517]/70">
                  <span className="font-bold text-[#141517]">
                    0{focusedBrandIdx + 1} / 0{filteredBrands.length}
                  </span>
                  <span className="text-[#141517]/30">—</span>
                  <span className="uppercase tracking-[0.16em] text-[#E59216] font-semibold">
                    {filteredBrands[focusedBrandIdx]?.name}
                  </span>
                </div>

                {filteredBrands.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous collection brand"
                      onClick={() => jumpToCard(focusedBrandIdx - 1)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#141517]/20 text-[#141517] hover:bg-[#141517] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next collection brand"
                      onClick={() => jumpToCard(focusedBrandIdx + 1)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#141517]/20 text-[#141517] hover:bg-[#141517] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE (< md): Clean Horizontal Swipeable Collection */}
        <div className="md:hidden py-20 px-5">
          <div className="pb-6 border-b border-[#141517]/12">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-2 w-2 rounded-full bg-[#E59216]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#141517]/65">
                Swipe Horizontally • Verified Archive
              </span>
            </div>
            <SplitTextReveal
              as="h2"
              lines={[
                { text: 'OUR BRANDS' },
                { text: 'The Simba collection', serifItalic: true, accent: true },
              ]}
              className="font-condensed text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#141517]"
            />

            <div
              className="mt-5 flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Filter Simba brands mobile"
            >
              {MENU_FILTERS.map((cat) => {
                const active = activeFilter === cat;
                const count =
                  cat === 'All'
                    ? BRANDS_LIST.length
                    : BRANDS_LIST.filter((b) => b.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(cat)}
                    className={`rounded-full px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#141517] text-white'
                        : 'bg-[#EDE7DA] text-[#141517]/75'
                    }`}
                  >
                    {cat}{' '}
                    <span className={active ? 'text-[#F5C419]' : 'text-[#141517]/45'}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4">
            {filteredBrands.map((brand, idx) => (
              <div key={brand.id} className="snap-center">
                {renderBrandSlideCard(brand, idx, idx === 0)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: DARK CRAFTSMANSHIP PILLARS + DUAL COUNTER-FLOW MARQUEE + QUOTE
         ================================================================ */}
      <section
        id="craftsmanship-pillars"
        ref={craftRef}
        className="relative bg-[#132215] text-[#F7F4ED] pt-24 pb-24 sm:pt-32 sm:pb-28 overflow-hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-[#E59216]/12 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-2 w-2 rounded-full bg-[#F5C419]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#F5C419]">
                  {SITE_INFO.addressTitle} • Integrated Operations
                </span>
              </div>
              <SplitTextReveal
                as="h2"
                lines={[
                  { text: 'BUILT WITH PURPOSE.' },
                  { text: 'Crafted in Tanzania', serifItalic: true, accent: true },
                ]}
                className="font-condensed text-5xl sm:text-7xl lg:text-[5rem] font-extrabold uppercase tracking-[-0.02em] text-white"
              />
            </div>

            <p className="max-w-md text-sm sm:text-base text-white/72 leading-relaxed">
              {SITE_INFO.heroSubtitle}
            </p>
          </div>

          {/* 3 Staggered Scroll-Parallax Craftsmanship Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {REFERENCE_EDITORIAL_PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.num}
                style={{ y: pillarOffsets[i] }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: LUX_EASE }}
                whileHover={{ y: -8 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-7 border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.35)] will-change-transform ${pillar.cardClass}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-condensed text-5xl font-extrabold text-white/25 group-hover:text-[#F5C419] transition-colors">
                    {pillar.num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
                    <Sparkles className="h-3 w-3 text-[#F5C419]" />
                    <span>SBL Standard</span>
                  </span>
                </div>

                {/* Borderless Radial-Feathered Photography Showcase */}
                <div
                  className="relative h-56 w-full flex items-center justify-center overflow-hidden mb-5"
                  style={{
                    WebkitMaskImage: FEATHER_MASK,
                    maskImage: FEATHER_MASK,
                  }}
                >
                  <motion.img
                    src={pillar.image}
                    alt={`${pillar.title} — Simba Beverages Kibaha`}
                    animate={{ scale: [0.98, 1.05, 0.98] }}
                    transition={{
                      duration: 11 + i * 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="h-full w-full object-contain object-center will-change-transform transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5C419]">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-condensed text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/78 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dual Counter-Flowing Alternating Solid & Outlined Display Ticker */}
        <div
          ref={marqueeStripRef}
          className="relative mt-20 sm:mt-24 border-y border-white/12 py-7 sm:py-9 overflow-hidden space-y-3 sm:space-y-4"
        >
          <motion.div
            style={{ x: scrollShift }}
            className="flex w-max items-center whitespace-nowrap"
          >
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
              className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12 will-change-transform"
            >
              {[...tickerNames, ...tickerNames].map((label, idx) => (
                <div
                  key={`r1-${label}-${idx}`}
                  className="flex items-center gap-8 sm:gap-12"
                >
                  <span
                    className={`font-condensed text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold uppercase leading-none tracking-[-0.02em] ${
                      idx % 2 === 0
                        ? 'text-[#F7F4ED]'
                        : 'outline-display-text'
                    }`}
                  >
                    {label}
                  </span>
                  <span className="h-3 w-3 rounded-full bg-[#F5C419]" />
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            animate={{ x: ['-50%', '0%'] }}
            transition={{ duration: 34, ease: 'linear', repeat: Infinity }}
            className="flex w-max items-center whitespace-nowrap gap-8 sm:gap-12 pr-8 sm:pr-12 will-change-transform"
          >
            {[
              ...tickerNames.slice().reverse(),
              ...tickerNames.slice().reverse(),
            ].map((label, idx) => (
              <div
                key={`r2-${label}-${idx}`}
                className="flex items-center gap-8 sm:gap-12"
              >
                <span
                  className={`font-condensed text-4xl sm:text-6xl lg:text-[4.6rem] font-extrabold uppercase leading-none tracking-[-0.02em] ${
                    idx % 2 === 1 ? 'text-[#F5C419]' : 'outline-display-text'
                  }`}
                >
                  {label}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-white/45" />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Centered Editorial Quote + Direct Story CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: LUX_EASE }}
          className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 pt-20 sm:pt-24 text-center"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#F5C419]">
            Simba Beverages Philosophy
          </span>
          <blockquote className="mt-5 font-serif italic text-3xl sm:text-5xl text-[#F7F4ED] leading-[1.16]">
            “{ABOUT_PAGE_QUOTES[0]}”
          </blockquote>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('manufacturing')}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F5C419] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#141517] hover:bg-white transition-colors cursor-pointer shadow-[0_14px_34px_rgba(245,196,25,0.24)]"
            >
              <span>Explore Kibaha Manufacturing</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('brands')}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Full Brands Directory</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          CLEAN BRAND PRESENTATION MODAL (ORIGINAL PHOTOGRAPHY + FORMAT SWITCHER)
         ================================================================ */}
      <AnimatePresence>
        {modalBrand && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalBrand(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 18 }}
              transition={{ duration: 0.35, ease: LUX_EASE }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-3xl overflow-hidden rounded-[32px] p-6 sm:p-9 text-white shadow-2xl border border-white/15 ${modalBrand.cardBgClass}`}
            >
              <button
                type="button"
                aria-label="Close brand details"
                onClick={() => setModalBrand(null)}
                className="absolute right-5 top-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
                <div className="md:col-span-5">
                  <div className="relative mx-auto max-w-[270px] aspect-[3/4] flex items-center justify-center">
                    {modalBrand.imageMissing ? (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <SimbaLogoMark size={84} />
                        <span className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5C419]">
                          Packaging Photo Unavailable
                        </span>
                      </div>
                    ) : (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={
                            modalBrand.formats[modalFormatIdx]?.image ??
                            modalBrand.image
                          }
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 1.03 }}
                          transition={{ duration: 0.35, ease: LUX_EASE }}
                          className="h-full w-full flex items-center justify-center overflow-hidden"
                          style={{
                            WebkitMaskImage: FEATHER_MASK,
                            maskImage: FEATHER_MASK,
                          }}
                        >
                          <img
                            src={
                              modalBrand.formats[modalFormatIdx]?.image ??
                              modalBrand.image
                            }
                            alt={`${modalBrand.name} — ${
                              modalBrand.formats[modalFormatIdx]?.label ?? 'Bottle'
                            }`}
                            className="h-full w-full object-contain object-center"
                          />
                        </motion.div>
                      </AnimatePresence>
                    )}
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col justify-center">
                  <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#F5C419]">
                    {modalBrand.categoryLabel}
                  </span>
                  <h3 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                    <span className="font-serif italic font-normal pr-2">
                      {modalBrand.serifTitle}
                    </span>
                    <span>{modalBrand.boldTitle}</span>
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-white/75">
                    {modalBrand.subhead}
                  </p>
                  <p className="mt-4 text-sm sm:text-base text-white/82 leading-relaxed">
                    {modalBrand.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {modalBrand.traits.map((trait) => (
                      <span
                        key={trait}
                        className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/90"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>

                  {modalBrand.formats.length > 1 && (
                    <div className="mt-6">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/60 mb-2">
                        Available Pack Formats
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {modalBrand.formats.map((fmt, idx) => {
                          const selected = idx === modalFormatIdx;
                          return (
                            <button
                              key={fmt.label}
                              type="button"
                              onClick={() => setModalFormatIdx(idx)}
                              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                                selected
                                  ? 'bg-[#F5C419] text-[#141517]'
                                  : 'bg-white/10 text-white hover:bg-white/20'
                              }`}
                            >
                              {fmt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setModalBrand(null);
                        onNavigate('contact');
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#141517] hover:bg-[#F5C419] transition-colors cursor-pointer"
                    >
                      <span>Distribution Enquiry</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    {modalBrand.featuredInHero && (
                      <button
                        type="button"
                        onClick={(e) => {
                          setModalBrand(null);
                          handleOpenInHero(e, modalBrand);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <span>Open in Hero Stage</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
