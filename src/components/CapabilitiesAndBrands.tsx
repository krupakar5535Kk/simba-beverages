import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Factory,
  Lightbulb,
  Microscope,
  Package,
  Pause,
  Play,
  Truck,
  X,
} from 'lucide-react';
import {
  BRANDS_LIST,
  CAPABILITIES,
  HERO_SHOWCASE_BRANDS,
  type BrandEntry,
  type BrandFilter,
  type PageRoute,
} from '../data/simbaOriginalData';
import {
  LUX_EASE,
  MagneticButton,
  SimbaLogoMark,
  SplitTextReveal,
} from './motion/MotionPrimitives';

const CAPABILITY_ICONS = {
  factory: Factory,
  package: Package,
  microscope: Microscope,
  lightbulb: Lightbulb,
  truck: Truck,
  award: Award,
};

const FILTERS: BrandFilter[] = ['All', 'Spirits', 'Vodka', 'Gin', 'Alcoholic Beverages'];

const FULL_BOTTLE_FEATHER =
  'radial-gradient(ellipse 46% 49% at 50% 50%, #000 72%, rgba(0,0,0,0.65) 86%, rgba(0,0,0,0.14) 95%, transparent 99%)';

export const CapabilitiesAndBrands: React.FC<{
  onNavigate: (page: PageRoute) => void;
  showCapabilities?: boolean;
  showPortfolio?: boolean;
  showFilterTabs?: boolean;
  externalModalBrand?: BrandEntry | null;
  onClearExternalModal?: () => void;
}> = ({
  onNavigate,
  showCapabilities = true,
  showPortfolio = true,
  showFilterTabs = true,
  externalModalBrand = null,
  onClearExternalModal,
}) => {
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [capPaused, setCapPaused] = useState(false);
  const [filter, setFilter] = useState<BrandFilter>('All');
  const [modalBrand, setModalBrand] = useState<BrandEntry | null>(null);
  const [modalFormatIdx, setModalFormatIdx] = useState(0);

  // Featured horizontal 3D rotating spotlight inside Portfolio Directory
  const [spotIdx, setSpotIdx] = useState(0);
  const [spotPrevIdx, setSpotPrevIdx] = useState(0);

  const selectSpot = (nextOrFn: number | ((curr: number) => number)) => {
    setSpotIdx((curr) => {
      const total = HERO_SHOWCASE_BRANDS.length;
      const raw = typeof nextOrFn === 'function' ? nextOrFn(curr) : nextOrFn;
      const next = ((raw % total) + total) % total;
      if (next !== curr) setSpotPrevIdx(curr);
      return next;
    });
  };

  useEffect(() => {
    if (!showPortfolio || modalBrand) return;
    const t = window.setTimeout(() => {
      selectSpot((c) => c + 1);
    }, 3400);
    return () => window.clearTimeout(t);
  }, [showPortfolio, spotIdx, modalBrand]);

  // Continuous sequential cycle of SBL disciplines (never freezes on accidental hover)
  useEffect(() => {
    if (!showCapabilities || capPaused) return;
    const t = window.setTimeout(() => {
      setActiveCapIdx((prev) => (prev + 1) % CAPABILITIES.length);
    }, 3600);
    return () => window.clearTimeout(t);
  }, [showCapabilities, capPaused, activeCapIdx]);

  useEffect(() => {
    if (externalModalBrand) {
      setModalFormatIdx(0);
      setModalBrand(externalModalBrand);
    }
  }, [externalModalBrand]);

  const closeModal = () => {
    setModalBrand(null);
    onClearExternalModal?.();
  };

  useEffect(() => {
    if (!modalBrand) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalBrand]);

  const visibleBrands =
    filter === 'All' ? BRANDS_LIST : BRANDS_LIST.filter((b) => b.category === filter);

  return (
    <>
      {/* WHAT WE DO — Synchronized Kinetic Discipline Showcase */}
      {showCapabilities && (
        <section
          id="capabilities"
          className="bg-[#EDE7DA] text-[#141517] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#141517]/10 overflow-x-clip"
        >
          <div className="mx-auto max-w-7xl grid gap-14 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#E59216] mb-3">
                  What We Do
                </div>
                <SplitTextReveal
                  lines={[
                    { text: 'SIX INTEGRATED' },
                    { text: 'Disciplines.', serifItalic: true, accent: true },
                  ]}
                  className="font-condensed text-5xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] text-[#141517]"
                />
                <p className="mt-4 text-base text-[#3A3D42] leading-relaxed">
                  Uniting beverage processing, in-house PET manufacturing, quality control,
                  formulation, logistics, and brand building under one Kibaha hub.
                </p>
              </div>

              {/* Editorial Masked Kinetic Numeral & Discipline Focus */}
              <div className="relative pt-5 border-t border-[#141517]/14 space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={CAPABILITIES[activeCapIdx].index}
                        initial={{ y: '85%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        exit={{ y: '-85%', opacity: 0 }}
                        transition={{ duration: 0.42, ease: LUX_EASE }}
                        className="inline-block font-condensed text-7xl sm:text-8xl font-extrabold leading-none text-[#141517]"
                      >
                        {CAPABILITIES[activeCapIdx].index}
                      </motion.span>
                    </AnimatePresence>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#0F65D8]">
                      / 0{CAPABILITIES.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-label={capPaused ? 'Play discipline reel' : 'Pause discipline reel'}
                    onClick={() => setCapPaused((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#141517]/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#141517] hover:bg-[#141517] hover:text-white transition-colors cursor-pointer"
                  >
                    {capPaused ? (
                      <>
                        <Play className="h-3 w-3 fill-current" />
                        <span>Auto</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={CAPABILITIES[activeCapIdx].title}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.3, ease: LUX_EASE }}
                    className="font-serif italic text-2xl sm:text-3xl text-[#E59216]"
                  >
                    {CAPABILITIES[activeCapIdx].title}
                  </motion.div>
                </AnimatePresence>

                <div className="h-[2px] w-full bg-[#141517]/12 overflow-hidden">
                  <motion.div
                    key={`cap-timer-${activeCapIdx}-${capPaused}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: capPaused ? 0 : 1 }}
                    transition={{ duration: capPaused ? 0.2 : 3.6, ease: 'linear' }}
                    className="h-full origin-left bg-[#0F65D8]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#141517]/12 border-y border-[#141517]/12">
              {CAPABILITIES.map((cap, idx) => {
                const Icon = CAPABILITY_ICONS[cap.iconName];
                const isSelected = idx === activeCapIdx;
                return (
                  <motion.div
                    key={cap.index}
                    onClick={() => setActiveCapIdx(idx)}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05, duration: 0.5, ease: LUX_EASE }}
                    className="relative py-6 px-4 sm:px-5 transition-colors cursor-pointer group"
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="sbl-cap-active-bg"
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        className="pointer-events-none absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#E59216]"
                      />
                    )}
                    <div className="relative z-10 flex items-start gap-5 pl-2">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center transition-colors ${
                          isSelected
                            ? 'text-[#0F65D8]'
                            : 'text-[#141517]/45 group-hover:text-[#141517]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3
                            className={`font-condensed text-2xl sm:text-3xl font-extrabold uppercase tracking-tight transition-colors ${
                              isSelected
                                ? 'text-[#0F65D8]'
                                : 'text-[#141517] group-hover:text-[#0F65D8]'
                            }`}
                          >
                            {cap.title}
                          </h3>
                          <span className="font-mono text-xs text-[#E59216] font-bold">
                            {cap.index}
                          </span>
                        </div>
                        <p className="mt-2 text-sm sm:text-base text-[#3A3D42] leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* OUR PORTFOLIO — Full Brands Page Directory + Horizontal 3D Rotating Signature Deck */}
      {showPortfolio && (
        <section id="brands" className="bg-[#F7F4ED] text-[#141517] overflow-hidden">
          {/* Top Dark 3D Rotating Flagship Stage */}
          <div className="bg-[#132215] text-white py-20 sm:py-24 px-5 sm:px-8 border-b border-white/10 overflow-hidden">
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#F5C419] mb-2">
                    Signature 3D Carousel
                  </div>
                  <SplitTextReveal
                    lines={[
                      { text: 'FLAGSHIP COLLECTION' },
                      { text: 'In Continuous Motion.', serifItalic: true, accent: true },
                    ]}
                    className="font-condensed text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] text-white"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous flagship bottle"
                    onClick={() => selectSpot((c) => c - 1)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-[#F5C419] hover:text-[#141517] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next flagship bottle"
                    onClick={() => selectSpot((c) => c + 1)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-[#F5C419] hover:text-[#141517] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Rotating 3D Horizontal Stage */}
              <div className="relative h-[430px] sm:h-[470px] w-full flex items-center justify-center [perspective:1400px]">
                {HERO_SHOWCASE_BRANDS.map((brand, idx) => {
                  const total = HERO_SHOWCASE_BRANDS.length;
                  const diff = (idx - spotIdx + total) % total;
                  const prevDiff = (idx - spotPrevIdx + total) % total;
                  let slot = 99;
                  if (diff === 0) slot = 0;
                  else if (diff === 1) slot = 1;
                  else if (diff === 2) slot = 2;
                  else if (diff === total - 1) slot = -1;
                  else if (diff === total - 2) slot = -2;

                  const visible = Math.abs(slot) <= 1;
                  const isCenter = slot === 0;
                  const wrapped = Math.abs(diff - prevDiff) > 2;

                  return (
                    <motion.div
                      key={brand.id}
                      onClick={() => {
                        if (isCenter) {
                          const found = BRANDS_LIST.find((b) => b.id === brand.id);
                          if (found) {
                            setModalFormatIdx(0);
                            setModalBrand(found);
                          }
                        } else {
                          selectSpot(idx);
                        }
                      }}
                      animate={{
                        x: slot === 0 ? '0%' : slot > 0 ? `${slot * 104}%` : `${slot * 104}%`,
                        scale: isCenter ? 1.04 : visible ? 0.88 : 0.72,
                        rotateY: slot * -15,
                        opacity: isCenter ? 1 : visible ? 0.8 : 0,
                        y: isCenter ? -6 : 10,
                      }}
                      transition={
                        wrapped
                          ? { duration: 0.65, ease: LUX_EASE }
                          : { type: 'spring', stiffness: 180, damping: 24 }
                      }
                      style={{
                        zIndex: isCenter ? 30 : visible ? 18 : 5,
                        transformStyle: 'preserve-3d',
                        pointerEvents: visible ? 'auto' : 'none',
                      }}
                      className={`absolute w-[265px] sm:w-[310px] lg:w-[345px] min-h-[395px] sm:min-h-[425px] rounded-[28px] p-6 border flex flex-col justify-between cursor-pointer ${
                        isCenter
                          ? 'border-[#F5C419]/60 shadow-[0_30px_75px_rgba(0,0,0,0.55)]'
                          : 'border-white/15'
                      } ${brand.cardBgClass}`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                        <span className="text-[#F5C419]">
                          {brand.index} / {brand.category}
                        </span>
                        <span className="text-white/65">{brand.abvLabel}</span>
                      </div>

                      <div
                        className="my-2 h-52 sm:h-56 w-full flex items-center justify-center overflow-hidden"
                        style={{
                          WebkitMaskImage: FULL_BOTTLE_FEATHER,
                          maskImage: FULL_BOTTLE_FEATHER,
                        }}
                      >
                        <motion.img
                          src={brand.image}
                          alt={brand.name}
                          animate={isCenter ? { y: [-3, 3, -3] } : { y: 0 }}
                          transition={{
                            duration: 5.5,
                            repeat: isCenter ? Infinity : 0,
                            ease: 'easeInOut',
                          }}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5C419] truncate">
                          {brand.subhead}
                        </p>
                        <h3 className="mt-1 text-2xl font-extrabold text-white">
                          <span className="font-serif italic font-normal pr-1.5">
                            {brand.serifTitle}
                          </span>
                          {brand.boldTitle}
                        </h3>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Complete Categorized Portfolio Grid */}
          <div className="py-24 sm:py-28 px-5 sm:px-8 mx-auto max-w-7xl">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 border-b border-[#141517]/12 pb-10">
              <div className="max-w-2xl">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-3">
                  Complete Directory
                </div>
                <SplitTextReveal
                  lines={[
                    { text: 'OUR BRANDS.' },
                    { text: 'Our Identity.', serifItalic: true, accent: true },
                  ]}
                  className="font-condensed text-5xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] text-[#141517]"
                />
                <p className="mt-4 text-base text-[#5A5D63]">
                  Distinctive products. Different personalities. One growing portfolio.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {showFilterTabs && (
                  <div className="flex flex-wrap gap-2">
                    {FILTERS.map((cat) => {
                      const active = filter === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setFilter(cat)}
                          className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                            active
                              ? 'text-white'
                              : 'bg-[#EDE7DA] text-[#141517]/75 hover:bg-[#141517]/10 hover:text-[#141517]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="brand-filter-indicator"
                              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                              className="absolute inset-0 rounded-full bg-[#141517]"
                            />
                          )}
                          <span className="relative z-10">{cat}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <MagneticButton variant="amber" onClick={() => onNavigate('contact')}>
                  Trade Enquiry
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visibleBrands.map((brand, idx) => (
                  <motion.article
                    key={brand.id}
                    layout
                    layoutId={`brand-tile-${brand.id}`}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: LUX_EASE }}
                    whileHover={{ y: -8, scale: 1.015 }}
                    onClick={() => {
                      setModalFormatIdx(0);
                      setModalBrand(brand);
                    }}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-7 text-white cursor-pointer border border-white/15 shadow-[0_20px_50px_rgba(20,21,23,0.14)] ${brand.cardBgClass}`}
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none select-none absolute left-1/2 top-16 -translate-x-1/2 font-condensed font-extrabold text-[4.5rem] leading-none uppercase tracking-tight text-white/[0.06] whitespace-nowrap"
                    >
                      {brand.watermark}
                    </div>

                    <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-[#F5C419]">
                        {brand.index} / <span className="text-white/85">{brand.category}</span>
                      </span>
                      <span className="text-white/65 truncate max-w-[140px]">
                        {brand.abvLabel}
                      </span>
                    </div>

                    <div className="relative z-10 my-3 h-[260px] w-full flex items-center justify-center">
                      {brand.imageMissing ? (
                        <div className="flex flex-col items-center justify-center p-6 text-center">
                          <SimbaLogoMark size={84} />
                          <span className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5C419]">
                            Official SBL Brand
                          </span>
                        </div>
                      ) : (
                        <div
                          className="relative h-full w-full flex items-center justify-center overflow-hidden"
                          style={{
                            WebkitMaskImage: FULL_BOTTLE_FEATHER,
                            maskImage: FULL_BOTTLE_FEATHER,
                          }}
                        >
                          <img
                            src={brand.image}
                            alt={brand.name}
                            className="h-full w-full object-contain object-center transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      )}
                    </div>

                    <div className="relative z-10 pt-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5C419] truncate">
                        {brand.subhead}
                      </p>
                      <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-white">
                        <span className="font-serif italic font-normal pr-1.5">
                          {brand.serifTitle}
                        </span>
                        <span>{brand.boldTitle}</span>
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed line-clamp-2">
                        {brand.description}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      )}

      {/* Full-Height Unclipped Brand Inspection Modal */}
      <AnimatePresence>
        {modalBrand && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-xl"
          >
            <motion.div
              layoutId={`brand-tile-${modalBrand.id}`}
              onClick={(e) => e.stopPropagation()}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className={`relative grid w-full max-w-3xl overflow-hidden rounded-[32px] border border-white/15 p-6 sm:p-9 text-white md:grid-cols-12 max-h-[90vh] ${modalBrand.cardBgClass}`}
            >
              <button
                type="button"
                aria-label="Close brand details"
                onClick={closeModal}
                className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#F5C419] hover:text-[#141517] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative md:col-span-5 flex items-center justify-center">
                <div className="relative w-full max-w-[260px] aspect-[2/3] flex items-center justify-center">
                  {modalBrand.imageMissing ? (
                    <SimbaLogoMark size={92} />
                  ) : (
                    <div
                      className="h-full w-full flex items-center justify-center overflow-hidden"
                      style={{
                        WebkitMaskImage: FULL_BOTTLE_FEATHER,
                        maskImage: FULL_BOTTLE_FEATHER,
                      }}
                    >
                      <img
                        src={
                          modalBrand.formats[modalFormatIdx]?.image ?? modalBrand.image
                        }
                        alt={modalBrand.name}
                        className="h-full w-full object-contain object-center"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-7 md:pl-6 flex flex-col justify-between pt-4 md:pt-0">
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C419]">
                    {modalBrand.categoryLabel}
                  </div>
                  <h3 className="mt-2 text-3xl sm:text-5xl font-extrabold text-white">
                    <span className="font-serif italic font-normal pr-2">
                      {modalBrand.serifTitle}
                    </span>
                    {modalBrand.boldTitle}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-white/75">
                    {modalBrand.abvLabel}
                  </p>
                  <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                    {modalBrand.description}
                  </p>

                  {modalBrand.formats.length > 1 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {modalBrand.formats.map((fmt, fIdx) => (
                        <button
                          key={fmt.label}
                          type="button"
                          onClick={() => setModalFormatIdx(fIdx)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                            fIdx === modalFormatIdx
                              ? 'bg-[#F5C419] text-[#141517]'
                              : 'bg-white/10 text-white hover:bg-white/20'
                          }`}
                        >
                          {fmt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap gap-3">
                  <MagneticButton
                    variant="amber"
                    onClick={() => {
                      closeModal();
                      onNavigate('contact');
                    }}
                  >
                    Trade Enquiry
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
