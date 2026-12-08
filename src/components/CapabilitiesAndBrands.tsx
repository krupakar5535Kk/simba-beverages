import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Factory,
  Lightbulb,
  Microscope,
  Package,
  Truck,
  X,
} from 'lucide-react';
import {
  BRANDS_LIST,
  CAPABILITIES,
  type BrandEntry,
  type BrandFilter,
  type PageRoute,
} from '../data/simbaOriginalData';
import {
  LUX_EASE,
  MagneticButton,
  SplitTextReveal,
  TiltFrame,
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
  const [altVariant, setAltVariant] = useState(false);

  // Auto-cycle capability highlights cleanly like an interactive motion reel
  useEffect(() => {
    if (!showCapabilities || capPaused) return;
    const t = window.setInterval(() => {
      setActiveCapIdx((prev) => (prev + 1) % CAPABILITIES.length);
    }, 3400);
    return () => window.clearInterval(t);
  }, [showCapabilities, capPaused]);

  useEffect(() => {
    if (externalModalBrand) {
      setAltVariant(false);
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
      {/* WHAT WE DO — Kibaha Orbital Motion-Graphics Discipline Showcase */}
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
                    { text: 'Six Integrated' },
                    { text: 'Disciplines.', serifItalic: true, accent: true },
                  ]}
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141517]"
                />
                <p className="mt-4 text-base text-[#5A5D63] leading-relaxed">
                  Uniting beverage processing, in-house PET manufacturing, quality control,
                  formulation, logistics, and brand building under one Kibaha hub.
                </p>
              </div>

              {/* Rotating Vector Motion-Graphics Orbital Dial */}
              <div
                onMouseEnter={() => setCapPaused(true)}
                onMouseLeave={() => setCapPaused(false)}
                className="relative flex items-center gap-6 pt-2"
              >
                <div className="relative h-36 w-36 shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 140 140" className="h-full w-full overflow-visible">
                    <motion.circle
                      cx="70"
                      cy="70"
                      r="64"
                      fill="none"
                      stroke="rgba(20,21,23,0.14)"
                      strokeDasharray="4 6"
                      animate={{ rotate: 360 }}
                      style={{ transformOrigin: '70px 70px' }}
                      transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.circle
                      cx="70"
                      cy="70"
                      r="48"
                      fill="none"
                      stroke="#E59216"
                      strokeWidth="1.5"
                      strokeDasharray="24 52"
                      animate={{ rotate: -360 }}
                      style={{ transformOrigin: '70px 70px' }}
                      transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                    />
                  </svg>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={CAPABILITIES[activeCapIdx].index}
                      initial={{ opacity: 0, scale: 0.86 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.08 }}
                      transition={{ duration: 0.3, ease: LUX_EASE }}
                      className="absolute inset-0 flex flex-col items-center justify-center text-center"
                    >
                      <span className="font-condensed text-4xl font-extrabold text-[#141517] leading-none">
                        {CAPABILITIES[activeCapIdx].index}
                      </span>
                      <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#0F65D8]">
                        / 0{CAPABILITIES.length}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E59216]">
                    Active Focus
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={CAPABILITIES[activeCapIdx].title}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: LUX_EASE }}
                      className="font-display text-xl font-bold text-[#141517]"
                    >
                      {CAPABILITIES[activeCapIdx].title}
                    </motion.div>
                  </AnimatePresence>
                  <div className="h-[2px] w-full bg-[#141517]/12 overflow-hidden">
                    {!capPaused && (
                      <motion.div
                        key={`cap-timer-${activeCapIdx}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 3.4, ease: 'linear' }}
                        className="h-full origin-left bg-[#0F65D8]"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div
              onMouseEnter={() => setCapPaused(true)}
              onMouseLeave={() => setCapPaused(false)}
              className="lg:col-span-7 divide-y divide-[#141517]/12 border-y border-[#141517]/12"
            >
              {CAPABILITIES.map((cap, idx) => {
                const Icon = CAPABILITY_ICONS[cap.iconName];
                const isSelected = idx === activeCapIdx;
                return (
                  <motion.div
                    key={cap.index}
                    onMouseEnter={() => setActiveCapIdx(idx)}
                    onClick={() => setActiveCapIdx(idx)}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05, duration: 0.5, ease: LUX_EASE }}
                    className="relative py-6 px-4 sm:px-5 transition-colors cursor-pointer"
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
                          isSelected ? 'text-[#0F65D8]' : 'text-[#141517]/45'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3
                            className={`font-display text-xl sm:text-2xl font-bold transition-colors ${
                              isSelected ? 'text-[#0F65D8]' : 'text-[#141517]'
                            }`}
                          >
                            {cap.title}
                          </h3>
                          <span className="font-mono text-xs text-[#E59216]">{cap.index}</span>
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

      {/* OUR PORTFOLIO — Our Brands. Our Identity. */}
      {showPortfolio && (
      <section id="brands" className="bg-[#F7F4ED] text-[#141517] py-24 sm:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 border-b border-[#141517]/12 pb-10">
            <div className="max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-3">
                Our Portfolio
              </div>
              <SplitTextReveal
                lines={[
                  { text: 'Our Brands.' },
                  { text: 'Our Identity.', serifItalic: true, accent: true },
                ]}
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141517]"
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
                        className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'text-white'
                            : 'border border-[#141517]/15 text-[#5A5D63] hover:border-[#0F65D8] hover:text-[#141517]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="brand-filter-indicator"
                            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-[#0F65D8]"
                          />
                        )}
                        <span className="relative z-10">{cat}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <MagneticButton variant="outline-dark" onClick={() => onNavigate('brands')}>
                Explore All Brands
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleBrands.map((brand) => (
                <motion.div
                  key={brand.id}
                  layout
                  layoutId={`brand-tile-${brand.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: LUX_EASE }}
                  onClick={() => {
                    setAltVariant(false);
                    setModalBrand(brand);
                  }}
                  className="group cursor-pointer"
                >
                  <TiltFrame maxTilt={5}>
                    <div className="overflow-hidden rounded-2xl border border-[#141517]/12 bg-[#EDE7DA] shadow-[0_14px_40px_rgba(20,21,23,0.06)] transition-shadow group-hover:shadow-[0_24px_60px_rgba(15,101,216,0.16)]">
                      <div className="relative aspect-[4/5] overflow-hidden bg-[#141517]">
                        {brand.imageMissing ? (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C1F26] via-[#141517] to-[#0B0D11] p-8 text-center">
                            <img
                              src={brand.image}
                              alt={`${brand.name} — Official SBL Emblem`}
                              loading="eager"
                              className="h-36 w-36 rounded-full object-contain bg-white p-1.5 shadow-2xl ring-2 ring-[#F5C419]/60 transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
                              Official SBL Brand
                            </span>
                          </div>
                        ) : (
                          <img
                            src={brand.image}
                            alt={brand.name}
                            loading="eager"
                            className="h-full w-full object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-105"
                          />
                        )}
                        <div className="absolute top-4 left-4 rounded-full bg-[#141517]/85 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5C419] backdrop-blur-md">
                          {brand.categoryLabel}
                        </div>
                      </div>

                      <div className="p-6 bg-[#F7F4ED]">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-2xl font-bold text-[#141517] group-hover:text-[#0F65D8] transition-colors">
                            {brand.name}
                          </h3>
                          <span className="text-xs font-semibold text-[#141517] inline-flex items-center gap-1">
                            Discover
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                        <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F65D8] font-semibold">
                          {brand.abvLabel}
                        </div>
                        <p className="mt-2.5 text-sm text-[#5A5D63] leading-relaxed">
                          {brand.description}
                        </p>
                      </div>
                    </div>
                  </TiltFrame>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      )}

      {/* Shared-Element Brand Modal */}
      <AnimatePresence>
        {modalBrand && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141517]/85 p-4 sm:p-6 backdrop-blur-xl"
          >
            <motion.div
              layoutId={`brand-tile-${modalBrand.id}`}
              onClick={(e) => e.stopPropagation()}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative grid w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#F7F4ED] text-[#141517] md:grid-cols-12 max-h-[90vh]"
            >
              <button
                type="button"
                aria-label="Close brand details"
                onClick={closeModal}
                className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141517] text-white hover:bg-[#0F65D8] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-72 md:h-auto md:col-span-6 overflow-hidden bg-[#141517] flex items-center justify-center">
                <img
                  src={
                    altVariant && modalBrand.secondaryImage
                      ? modalBrand.secondaryImage
                      : modalBrand.image
                  }
                  alt={modalBrand.name}
                  className={`h-full w-full ${
                    modalBrand.imageMissing
                      ? 'object-contain p-12 bg-white/5'
                      : 'object-cover object-[50%_20%]'
                  }`}
                />
                {modalBrand.secondaryImage && (
                  <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAltVariant(false)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                        !altVariant ? 'bg-[#F5C419] text-[#141517]' : 'bg-black/60 text-white'
                      }`}
                    >
                      Primary
                    </button>
                    <button
                      type="button"
                      onClick={() => setAltVariant(true)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                        altVariant ? 'bg-[#F5C419] text-[#141517]' : 'bg-black/60 text-white'
                      }`}
                    >
                      Alternate Format
                    </button>
                  </div>
                )}
              </div>

              <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F65D8] font-bold">
                    {modalBrand.categoryLabel}
                  </div>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#141517]">
                    {modalBrand.name}
                  </h3>
                  <div className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#E59216] font-semibold">
                    {modalBrand.abvLabel}
                  </div>
                  <p className="mt-4 text-base text-[#3A3D42] leading-relaxed">
                    {modalBrand.description}
                  </p>
                  <p className="mt-4 text-sm text-[#5A5D63] leading-relaxed">
                    {modalBrand.originTag} • Manufactured and packaged by Simba Beverages Limited in Kibaha, Tanzania.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#141517]/12 flex flex-wrap gap-3">
                  <MagneticButton
                    variant="cobalt"
                    onClick={() => {
                      closeModal();
                      onNavigate('contact');
                    }}
                  >
                    Trade Enquiry
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                  <MagneticButton
                    variant="outline-dark"
                    onClick={() => {
                      closeModal();
                      onNavigate('brands');
                    }}
                  >
                    All Brands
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
