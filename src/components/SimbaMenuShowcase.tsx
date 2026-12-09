import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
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
  const [autoScrolling, setAutoScrolling] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [activePillar, setActivePillar] = useState(1);
  const [prevPillar, setPrevPillar] = useState(1);
  const [pillarHovered, setPillarHovered] = useState(false);
  const [pillarManualPaused, setPillarManualPaused] = useState(false);

  const marqueeStripRef = useRef<HTMLDivElement>(null);

  const selectPillar = (nextOrUpdater: number | ((prev: number) => number)) => {
    setActivePillar((curr) => {
      const raw =
        typeof nextOrUpdater === 'function' ? nextOrUpdater(curr) : nextOrUpdater;
      const total = REFERENCE_EDITORIAL_PILLARS.length;
      const normalized = ((raw % total) + total) % total;
      if (normalized !== curr) {
        setPrevPillar(curr);
      }
      return normalized;
    });
  };

  useEffect(() => {
    if (pillarHovered || pillarManualPaused || modalBrand) return;
    const timer = window.setInterval(() => {
      selectPillar((curr) => curr + 1);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [pillarHovered, pillarManualPaused, modalBrand]);

  // Continuous 60fps horizontal motion engine for OUR BRANDS
  const baseX = useMotionValue(0);

  const filteredBrands =
    activeFilter === 'All'
      ? BRANDS_LIST
      : BRANDS_LIST.filter((b) => b.category === activeFilter);

  const shouldConveyorLoop = filteredBrands.length > 3;

  useEffect(() => {
    setModalFormatIdx(0);
  }, [modalBrand]);

  useEffect(() => {
    baseX.set(0);
  }, [activeFilter, baseX]);

  useAnimationFrame((_, delta) => {
    if (!shouldConveyorLoop || !autoScrolling || isHovered || modalBrand) return;
    // Smooth steady leftward conveyor drift (-3.2% of double-track per second -> ~31s loop)
    let next = baseX.get() - 3.2 * (delta / 1000);
    if (next <= -50) next += 50;
    baseX.set(next);
  });

  const conveyorX = useTransform(baseX, (v) => `${v}%`);

  const nudgeConveyor = (dir: 1 | -1) => {
    if (!shouldConveyorLoop) return;
    let next = baseX.get() - dir * 6.25;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  };

  const { scrollYProgress: marqueeProgress } = useScroll({
    target: marqueeStripRef,
    offset: ['start end', 'end start'],
  });
  const scrollShift = useTransform(marqueeProgress, [0, 1], ['0%', '-12%']);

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

  const tickerNames = HERO_SHOWCASE_BRANDS.map((b) => b.name.toUpperCase());

  const renderBrandSlideCard = (brand: BrandEntry, key: string, idx: number) => {
    const isHeroActive = activeHeroBrandId === brand.id;
    return (
      <motion.article
        key={key}
        whileHover={{ y: -8, scale: 1.015 }}
        transition={{ duration: 0.35, ease: LUX_EASE }}
        onClick={() => setModalBrand(brand)}
        className={`group relative shrink-0 w-[82vw] sm:w-[330px] lg:w-[355px] flex flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-7 text-white cursor-pointer border transition-shadow duration-500 ${
          isHeroActive
            ? 'border-[#F5C419] shadow-[0_24px_65px_rgba(229,146,22,0.28)]'
            : 'border-white/15 shadow-[0_20px_50px_rgba(20,21,23,0.14)]'
        } ${brand.cardBgClass}`}
      >
        <div
          aria-hidden
          className="pointer-events-none select-none absolute left-1/2 top-16 -translate-x-1/2 font-condensed font-extrabold text-[4.5rem] leading-none uppercase tracking-tight text-white/[0.06] whitespace-nowrap"
        >
          {brand.watermark}
        </div>

        {/* Clean Single-Line Metadata Bar */}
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

        {/* Borderless Feathered Studio Bottle Stage */}
        <div className="relative z-10 my-3 h-[240px] sm:h-[265px] w-full flex items-center justify-center">
          {brand.imageMissing ? (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <SimbaLogoMark size={84} />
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
                  delay: idx * 0.25,
                }}
                className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
              />
            </div>
          )}
        </div>

        {/* Uncluttered Typography & Single-Line Actions */}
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
          SECTION 1: AUTOMATIC SIDE-SCROLLING BRAND CONVEYOR ("OUR BRANDS")
         ================================================================ */}
      <section className="bg-[#F7F4ED] text-[#141517] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#141517]/12">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-2 w-2 rounded-full bg-[#E59216]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#141517]/65">
                  Auto-Sliding Portfolio · Original Photography
                </span>
              </div>

              <SplitTextReveal
                as="h2"
                lines={[
                  { text: 'OUR BRANDS' },
                  { text: 'The Simba collection', serifItalic: true, accent: true },
                ]}
                className="font-condensed text-4xl sm:text-6xl xl:text-[4.25rem] font-extrabold uppercase tracking-[-0.02em] text-[#141517]"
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
                      onClick={() => setActiveFilter(cat)}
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
        </div>

        {/* Continuous Smooth Side-Scrolling Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative mt-10 w-full overflow-hidden py-3"
        >
          {shouldConveyorLoop ? (
            <motion.div
              style={{ x: conveyorX }}
              className="flex w-max items-stretch gap-6 lg:gap-7 pr-6 lg:pr-7 will-change-transform"
            >
              {[...filteredBrands, ...filteredBrands].map((brand, idx) =>
                renderBrandSlideCard(brand, `${brand.id}-loop-${idx}`, idx)
              )}
            </motion.div>
          ) : (
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 flex flex-wrap justify-center gap-6 lg:gap-7">
              {filteredBrands.map((brand, idx) =>
                renderBrandSlideCard(brand, `${brand.id}-static`, idx)
              )}
            </div>
          )}
        </div>

        {/* Clean Unboxed Conveyor Transport Strip */}
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 mt-6 flex items-center justify-between gap-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#141517]/60">
            {shouldConveyorLoop
              ? isHovered
                ? 'Paused on Hover • Click Any Bottle to Inspect'
                : autoScrolling
                  ? 'Live Side-Scrolling Stream • Hover to Pause'
                  : 'Paused • Click Play to Resume Stream'
              : `Showing ${filteredBrands.length} Verified SBL Brand${filteredBrands.length === 1 ? '' : 's'}`}
          </div>

          {shouldConveyorLoop && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Scroll brands left"
                onClick={() => nudgeConveyor(-1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#141517]/20 text-[#141517] hover:bg-[#141517] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={autoScrolling ? 'Pause auto scroll' : 'Play auto scroll'}
                onClick={() => setAutoScrolling((p) => !p)}
                className="inline-flex h-9 px-3.5 items-center gap-1.5 rounded-full border border-[#141517]/20 font-mono text-[10px] uppercase tracking-[0.14em] text-[#141517] hover:bg-[#141517] hover:text-white transition-colors cursor-pointer"
              >
                {autoScrolling ? (
                  <>
                    <Pause className="h-3 w-3" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 fill-current" />
                    <span>Auto Slide</span>
                  </>
                )}
              </button>
              <button
                type="button"
                aria-label="Scroll brands right"
                onClick={() => nudgeConveyor(1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#141517]/20 text-[#141517] hover:bg-[#141517] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
          SECTION 2: HORIZONTAL 3D ROTATING CRAFTSMANSHIP PILLARS + MARQUEE + QUOTE
         ================================================================ */}
      <section
        id="craftsmanship-pillars"
        className="relative bg-[#132215] text-[#F7F4ED] pt-24 pb-24 sm:pt-32 sm:pb-28 overflow-hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-[#E59216]/12 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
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

          {/* 3D Horizontal Rotating Pillar Carousel */}
          <div
            onMouseEnter={() => setPillarHovered(true)}
            onMouseLeave={() => setPillarHovered(false)}
            className="relative w-full h-[465px] sm:h-[490px] flex items-center justify-center [perspective:1400px]"
          >
            {REFERENCE_EDITORIAL_PILLARS.map((pillar, i) => {
              const total = REFERENCE_EDITORIAL_PILLARS.length;
              const getSlot = (idx: number, centerIdx: number): -1 | 0 | 1 => {
                const diff = (idx - centerIdx + total) % total;
                if (diff === 0) return 0;
                return diff === 1 ? 1 : -1;
              };

              const slot = getSlot(i, activePillar);
              const prevSlot = getSlot(i, prevPillar);
              const isCenter = slot === 0;
              const isBackWrap = Math.abs(slot - prevSlot) === 2;

              return (
                <motion.div
                  key={pillar.num}
                  role="button"
                  tabIndex={0}
                  aria-label={`${pillar.num} ${pillar.title}`}
                  aria-pressed={isCenter}
                  onClick={() => {
                    if (isCenter) {
                      selectPillar((curr) => curr + 1);
                    } else {
                      selectPillar(i);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectPillar(isCenter ? (curr) => curr + 1 : i);
                    }
                  }}
                  animate={{
                    x: slot === 0 ? '0%' : slot === 1 ? '106%' : '-106%',
                    scale: isCenter ? 1.03 : isBackWrap ? 0.84 : 0.9,
                    rotateY: slot === 0 ? 0 : slot === 1 ? -14 : 14,
                    opacity: isCenter ? 1 : isBackWrap ? 0.72 : 0.85,
                    y: isCenter ? -6 : 10,
                  }}
                  transition={
                    isBackWrap
                      ? { duration: 0.76, ease: LUX_EASE }
                      : { type: 'spring', stiffness: 175, damping: 24, mass: 1 }
                  }
                  style={{
                    zIndex: isCenter ? 30 : isBackWrap ? 8 : 20,
                    transformStyle: 'preserve-3d',
                  }}
                  whileHover={!isCenter ? { scale: 0.93, opacity: 0.96 } : { y: -10 }}
                  className={`group absolute w-[265px] sm:w-[300px] md:w-[235px] lg:w-[295px] xl:w-[365px] min-h-[430px] sm:min-h-[445px] flex flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-7 border transition-shadow duration-500 cursor-pointer will-change-transform ${
                    isCenter
                      ? 'border-[#F5C419]/60 shadow-[0_32px_80px_rgba(0,0,0,0.55)]'
                      : 'border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.3)]'
                  } ${pillar.cardClass}`}
                >
                  {/* Subtle Gold Sweep Highlight on Center Spotlight Card */}
                  {isCenter && (
                    <motion.div
                      key={`pillar-progress-${activePillar}-${pillarHovered || pillarManualPaused}`}
                      initial={{ scaleX: 0 }}
                      animate={{
                        scaleX: pillarHovered || pillarManualPaused ? 0 : 1,
                      }}
                      transition={{
                        duration: pillarHovered || pillarManualPaused ? 0.2 : 3.6,
                        ease: 'linear',
                      }}
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left bg-[#F5C419]"
                    />
                  )}

                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-condensed text-5xl font-extrabold transition-colors ${
                        isCenter
                          ? 'text-[#F5C419]'
                          : 'text-white/25 group-hover:text-white/60'
                      }`}
                    >
                      {pillar.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                      SBL Standard
                    </span>
                  </div>

                  {/* Borderless Radial-Feathered Photography Showcase */}
                  <div
                    className="relative h-48 sm:h-52 w-full flex items-center justify-center overflow-hidden mb-4"
                    style={{
                      WebkitMaskImage: FEATHER_MASK,
                      maskImage: FEATHER_MASK,
                    }}
                  >
                    <motion.img
                      src={pillar.image}
                      alt={`${pillar.title} — Simba Beverages Kibaha`}
                      animate={
                        isCenter
                          ? { scale: [1, 1.06, 1], y: [-3, 3, -3] }
                          : { scale: 0.96, y: 0 }
                      }
                      transition={{
                        duration: isCenter ? 6.5 : 0.5,
                        repeat: isCenter ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                      className="h-full w-full object-contain object-center will-change-transform"
                    />
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5C419]">
                      {pillar.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-condensed text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-white/78 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Horizontal Rotation Transport & Step Selector */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {REFERENCE_EDITORIAL_PILLARS.map((pillar, i) => {
                const active = i === activePillar;
                return (
                  <button
                    key={`tab-${pillar.num}`}
                    type="button"
                    onClick={() => selectPillar(i)}
                    className={`relative rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      active
                        ? 'text-[#141517]'
                        : 'border border-white/15 text-white/65 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="craft-pillar-active-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-[#F5C419]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2 font-semibold">
                      <span>{pillar.num}</span>
                      <span className="hidden sm:inline">{pillar.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Rotate operations carousel left"
                onClick={() => selectPillar((curr) => curr - 1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-[#141517] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={
                  pillarManualPaused
                    ? 'Resume horizontal rotation'
                    : 'Pause horizontal rotation'
                }
                onClick={() => setPillarManualPaused((p) => !p)}
                className="inline-flex h-9 px-3.5 items-center gap-1.5 rounded-full border border-white/20 font-mono text-[10px] uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[#141517] transition-colors cursor-pointer"
              >
                {pillarManualPaused ? (
                  <>
                    <Play className="h-3 w-3 fill-current" />
                    <span>Rotate</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" />
                    <span>Pause</span>
                  </>
                )}
              </button>
              <button
                type="button"
                aria-label="Rotate operations carousel right"
                onClick={() => selectPillar((curr) => curr + 1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-[#141517] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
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
