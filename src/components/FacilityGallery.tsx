import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItemEntry } from '../data/simbaOriginalData';
import { LUX_EASE, SimbaLogoMark, SplitTextReveal } from './motion/MotionPrimitives';

const REEL_FEATHER =
  'radial-gradient(ellipse 46% 48% at 50% 50%, #000 44%, rgba(0,0,0,0.72) 66%, rgba(0,0,0,0.2) 86%, transparent 99%)';

export const FacilityGallery: React.FC = () => {
  const [activeItem, setActiveItem] = useState<GalleryItemEntry | null>(null);
  const closingRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: closingRef,
    offset: ['start end', 'end start'],
  });
  const statementScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.03, 0.98]);
  const lineTopX = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const lineBottomX = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
      if (e.key === 'ArrowRight') {
        const idx = GALLERY_ITEMS.findIndex((g) => g.id === activeItem.id);
        setActiveItem(GALLERY_ITEMS[(idx + 1) % GALLERY_ITEMS.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = GALLERY_ITEMS.findIndex((g) => g.id === activeItem.id);
        setActiveItem(GALLERY_ITEMS[(idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem]);

  const stepItem = (dir: 1 | -1) => {
    if (!activeItem) return;
    const idx = GALLERY_ITEMS.findIndex((g) => g.id === activeItem.id);
    setActiveItem(GALLERY_ITEMS[(idx + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length]);
  };

  return (
    <div id="gallery" className="overflow-x-clip">
      {/* Continuous Unboxed Brand Filmstrip Lookbook */}
      <section className="bg-[#F7F4ED] text-[#141517] py-24 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-14 border-b border-[#141517]/12 pb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#E59216] mb-3">
              Verified Portfolio Reel
            </div>
            <SplitTextReveal
              lines={[
                { text: 'SBL Craft &' },
                { text: 'Signature Bottles.', serifItalic: true, accent: true },
              ]}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141517]"
            />
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5A5D63]">
            Click any frame to inspect
          </p>
        </div>

        {/* Continuous Motion-Graphics Stream of Verified Feathered Bottle Plates */}
        <div className="relative w-full overflow-hidden py-4">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
            className="flex w-max items-stretch gap-7 pr-7 will-change-transform hover:[animation-play-state:paused]"
          >
            {[...GALLERY_ITEMS, ...GALLERY_ITEMS].map((item, idx) => (
              <motion.figure
                key={`${item.id}-${idx}`}
                onClick={() => setActiveItem(item)}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.35, ease: LUX_EASE }}
                className="group shrink-0 w-[260px] sm:w-[300px] cursor-pointer"
              >
                <div className="relative h-[340px] rounded-[26px] bg-[#141517] overflow-hidden flex items-center justify-center p-4 shadow-[0_20px_50px_rgba(20,21,23,0.12)]">
                  <div
                    className="h-full w-full flex items-center justify-center overflow-hidden"
                    style={{
                      WebkitMaskImage: REEL_FEATHER,
                      maskImage: REEL_FEATHER,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                <figcaption className="mt-3.5 flex items-baseline justify-between gap-2 px-1">
                  <div>
                    <div className="font-display text-lg font-bold text-[#141517] group-hover:text-[#0F65D8] transition-colors">
                      {item.caption}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E59216] mt-0.5">
                      {item.actualSubject}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#0F65D8] font-bold">
                    0{(idx % GALLERY_ITEMS.length) + 1}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Closing Motion-Graphics Statement ("We Are Building Simba.") */}
      <section
        ref={closingRef}
        className="relative bg-gradient-to-br from-[#0F65D8] via-[#0D56B8] to-[#08387D] text-white py-28 sm:py-36 px-5 sm:px-8 text-center overflow-hidden"
      >
        {/* Counter-Sliding Giant Ghost Watermarks */}
        <motion.div
          aria-hidden
          style={{ x: lineTopX }}
          className="pointer-events-none select-none font-condensed text-[15vw] font-extrabold uppercase leading-none text-white/[0.06] whitespace-nowrap will-change-transform"
        >
          BORN IN TANZANIA • CRAFTED WITH PURPOSE
        </motion.div>

        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 border-dashed"
        />
        <motion.div
          aria-hidden
          animate={{ rotate: -360 }}
          transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F5C419]/15"
        />
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.25, 1], opacity: [0.16, 0.34, 0.16] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C419]/22 blur-[95px]"
        />

        <motion.div style={{ scale: statementScale }} className="relative z-10 mx-auto max-w-5xl flex flex-col items-center py-6">
          <SimbaLogoMark size={68} className="mb-6" />
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#F5C419] mb-4">
            Building for Tomorrow
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-white/90">
            WE ARE BUILDING MORE THAN A BEVERAGE PORTFOLIO.
          </h2>
          <div className="mt-4 font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
            WE ARE BUILDING SIMBA.
          </div>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-white/80">
            SIMBA BEVERAGES LIMITED • PROUDLY TANZANIAN • GROWING FOR AFRICA
          </p>
        </motion.div>

        <motion.div
          aria-hidden
          style={{ x: lineBottomX }}
          className="pointer-events-none select-none font-condensed text-[15vw] font-extrabold uppercase leading-none text-white/[0.06] whitespace-nowrap will-change-transform"
        >
          SIMBA BEVERAGES • KIBAHA • TANZANIA
        </motion.div>
      </section>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141517]/90 p-4 sm:p-8 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/16 bg-[#141517] text-white"
            >
              <button
                type="button"
                aria-label="Close gallery view"
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-white hover:bg-[#F5C419] hover:text-[#141517] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="h-[60vh] bg-[#0D0E10] flex items-center justify-center p-6">
                <div
                  className="h-full w-full flex items-center justify-center overflow-hidden"
                  style={{
                    WebkitMaskImage: REEL_FEATHER,
                    maskImage: REEL_FEATHER,
                  }}
                >
                  <img
                    src={activeItem.image}
                    alt={activeItem.alt}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-6 border-t border-white/12">
                <div>
                  <div className="font-display text-lg font-bold">{activeItem.caption}</div>
                  <div className="font-mono text-xs text-[#F5C419] mt-0.5">
                    {activeItem.actualSubject}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => stepItem(-1)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:border-[#F5C419] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => stepItem(1)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:border-[#F5C419] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
