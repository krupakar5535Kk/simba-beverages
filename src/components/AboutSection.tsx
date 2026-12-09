import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  ABOUT_PAGE_QUOTES,
  HERO_SHOWCASE_BRANDS,
  INTRO_SECTION,
  type PageRoute,
} from '../data/simbaOriginalData';
import {
  LUX_EASE,
  MagneticButton,
  SplitTextReveal,
} from './motion/MotionPrimitives';

const CRAFT_QUALITIES = [
  'Quality Ingredients',
  'Disciplined Manufacturing',
  'In-House PET Packaging',
  'Consistent Taste',
  'Rooted in Kibaha',
];

const FEATURED_TRIAD = [
  HERO_SHOWCASE_BRANDS[0], // Mizizi Spirit
  HERO_SHOWCASE_BRANDS[1], // Kingston Reserve
  HERO_SHOWCASE_BRANDS[3], // Leo Waragi
].filter(Boolean);

const BOTTLE_FEATHER =
  'radial-gradient(ellipse 46% 49% at 50% 50%, #000 72%, rgba(0,0,0,0.65) 86%, rgba(0,0,0,0.14) 95%, transparent 99%)';

export const AboutSection: React.FC<{
  onNavigate: (page: PageRoute) => void;
}> = ({ onNavigate }) => {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [activeBullet, setActiveBullet] = useState(0);

  const darkStoryRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: darkStoryRef,
    offset: ['start end', 'end start'],
  });
  const bgWordsX = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  const manifestoRef = useRef<HTMLElement>(null);
  const { scrollYProgress: manifestoProgress } = useScroll({
    target: manifestoRef,
    offset: ['start end', 'end start'],
  });
  const stageParallaxY = useTransform(manifestoProgress, [0, 1], [24, -24]);

  // Smooth sequential rotation through the 3 flagship bottles in Rooted in Kibaha
  useEffect(() => {
    const t = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % FEATURED_TRIAD.length);
    }, 3600);
    return () => window.clearInterval(t);
  }, []);

  // Sequentially pulse through Kibaha bullets cleanly
  useEffect(() => {
    const t = window.setInterval(() => {
      setActiveBullet((prev) => (prev + 1) % INTRO_SECTION.bullets.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, []);

  const currentShowcase = FEATURED_TRIAD[activeSlideIdx] ?? FEATURED_TRIAD[0];

  return (
    <div id="story" className="overflow-x-clip">
      {/* PART 1: PURE EDITORIAL MOTION MANIFESTO (NO AI STAT CARDS / NO RADAR DIALS) */}
      <section
        ref={darkStoryRef}
        className="relative bg-gradient-to-b from-[#132215] via-[#131715] to-[#141517] text-white py-28 sm:py-36 px-5 sm:px-8 overflow-hidden"
      >
        <motion.div
          aria-hidden
          style={{ x: bgWordsX }}
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 font-condensed text-[19vw] font-extrabold uppercase leading-none text-white/[0.03] whitespace-nowrap will-change-transform"
        >
          TANZANIAN CRAFT • BUILT TO ENDURE
        </motion.div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: LUX_EASE }}
            className="font-mono text-xs uppercase tracking-[0.26em] text-[#F5C419] mb-6"
          >
            Our Story — Kibaha, Tanzania
          </motion.div>

          <SplitTextReveal
            lines={[
              { text: 'A TANZANIAN COMPANY' },
              { text: 'Built to Last.', serifItalic: true, accent: true },
            ]}
            className="font-condensed text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold uppercase tracking-[-0.02em]"
          />

          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.1, ease: LUX_EASE }}
            className="mt-8 max-w-3xl font-serif italic text-2xl sm:text-4xl text-white/90 leading-[1.24]"
          >
            “{ABOUT_PAGE_QUOTES[1]}”
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.16, ease: LUX_EASE }}
            className="mt-6 max-w-2xl text-base sm:text-lg text-white/70 leading-relaxed"
          >
            From a single facility in Kibaha to a growing portfolio of distinctive brands — Simba
            Beverages is building something that endures through quality manufacturing, disciplined
            execution, and pride in Tanzanian craft.
          </motion.p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <MagneticButton variant="amber" onClick={() => onNavigate('about')}>
              Read Our Story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <button
              type="button"
              onClick={() => onNavigate('manufacturing')}
              className="font-mono text-xs uppercase tracking-[0.2em] text-white/70 hover:text-[#F5C419] transition-colors cursor-pointer"
            >
              Kibaha Operations →
            </button>
          </div>
        </div>

        {/* Continuous Horizontal Typographic Stream (Pure Editorial Ticker) */}
        <div className="mt-20 border-y border-white/10 py-5 overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
            className="flex w-max items-center whitespace-nowrap gap-10 pr-10 will-change-transform"
          >
            {[...CRAFT_QUALITIES, ...CRAFT_QUALITIES, ...CRAFT_QUALITIES].map(
              (item, idx) => (
                <div key={`${item}-${idx}`} className="flex items-center gap-10">
                  <span className="font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-[0.14em] text-white/75">
                    {item}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#F5C419]" />
                </div>
              )
            )}
          </motion.div>
        </div>
      </section>

      {/* PART 2: ROOTED IN KIBAHA — FLOATING STUDIO BOTTLE CROSSFADE (NO BOXED RINGS) */}
      <section
        ref={manifestoRef}
        className="relative bg-[#F7F4ED] text-[#141517] py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl grid gap-14 lg:grid-cols-12 items-center">
          {/* Left Kinetic 3D Studio Showcase (Full-Height Bottle + Horizontal Depth Flip) */}
          <motion.div
            style={{ y: stageParallaxY }}
            className="lg:col-span-5 relative flex flex-col items-center justify-center will-change-transform"
          >
            <div className="relative w-full max-w-[360px] aspect-[2/3] rounded-[34px] bg-gradient-to-b from-[#17191C] via-[#131715] to-[#0D0F12] flex items-center justify-center overflow-hidden shadow-[0_32px_70px_rgba(20,21,23,0.18)] [perspective:1200px]">
              {/* Dynamic ambient glow matching the currently active bottle */}
              <motion.div
                aria-hidden
                animate={{
                  backgroundColor: currentShowcase.spotlightGlow,
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  backgroundColor: { duration: 0.7 },
                  scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="pointer-events-none absolute inset-10 rounded-full blur-3xl opacity-75"
              />

              {/* Subtle Top Crown Hairline & Index Watermark */}
              <span
                aria-hidden
                className="pointer-events-none select-none absolute top-7 font-condensed text-[5.2rem] font-extrabold uppercase leading-none text-white/[0.04] whitespace-nowrap"
              >
                {currentShowcase.watermark}
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentShowcase.id}
                  initial={{ opacity: 0, x: 56, rotateY: -18, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -56, rotateY: 18, scale: 0.92 }}
                  transition={{ duration: 0.65, ease: LUX_EASE }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative z-10 h-full w-full flex items-center justify-center p-4"
                >
                  <div
                    className="h-full w-full flex items-center justify-center overflow-hidden"
                    style={{
                      WebkitMaskImage: BOTTLE_FEATHER,
                      maskImage: BOTTLE_FEATHER,
                    }}
                  >
                    <motion.img
                      src={currentShowcase.image}
                      alt={`${currentShowcase.name} — Simba Beverages`}
                      animate={{ y: [0, -6, 0], scale: [0.96, 1.0, 0.96] }}
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="h-full w-full object-contain will-change-transform"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean Inline Switcher Below Bottle */}
            <div className="mt-5 flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em]">
              {FEATURED_TRIAD.map((b, idx) => {
                const active = idx === activeSlideIdx;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`relative py-1 transition-colors cursor-pointer ${
                      active
                        ? 'text-[#141517] font-bold'
                        : 'text-[#141517]/45 hover:text-[#141517]'
                    }`}
                  >
                    <span>{b.boldTitle}</span>
                    {active && (
                      <motion.span
                        layoutId="sbl-rooted-bottle-line"
                        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#E59216]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Unboxed Editorial Prose & Sequential Pillar Reveal */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#E59216] mb-3">
              {INTRO_SECTION.eyebrow}
            </div>
            <SplitTextReveal
              lines={[
                { text: 'ROOTED IN KIBAHA.' },
                { text: 'Crafted to Endure.', serifItalic: true, accent: true },
              ]}
              className="font-condensed text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] text-[#141517]"
            />

            <div className="mt-6 space-y-4 text-base text-[#3A3D42] leading-relaxed">
              {INTRO_SECTION.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <ul className="mt-8 divide-y divide-[#141517]/12 border-y border-[#141517]/12">
              {INTRO_SECTION.bullets.map((bullet, idx) => {
                const active = idx === activeBullet;
                return (
                  <motion.li
                    key={bullet}
                    onMouseEnter={() => setActiveBullet(idx)}
                    className="relative flex items-center gap-4 py-4 text-sm sm:text-base font-medium text-[#141517] cursor-pointer"
                  >
                    {active && (
                      <motion.span
                        layoutId="sbl-story-active-rail"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-[#E59216]"
                      />
                    )}
                    <span
                      className={`ml-3 font-mono text-xs transition-colors ${
                        active ? 'text-[#E59216] font-bold' : 'text-[#141517]/40'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`transition-colors ${
                        active ? 'text-[#141517] font-semibold' : 'text-[#3A3D42]'
                      }`}
                    >
                      {bullet}
                    </span>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-8">
              <MagneticButton variant="charcoal" onClick={() => onNavigate('about')}>
                Discover Our Story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
