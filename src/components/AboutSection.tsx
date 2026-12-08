import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  INTRO_SECTION,
  KEY_HIGHLIGHT_STATS,
  type PageRoute,
} from '../data/simbaOriginalData';
import {
  LUX_EASE,
  MagneticButton,
  SimbaLogoMark,
  SplitTextReveal,
} from './motion/MotionPrimitives';

const ORBIT_STATIONS = [
  { angle: -90, tag: 'Portfolio', headline: '6+ Distinctive Brands' },
  { angle: 0, tag: 'Range', headline: 'Multi-Category Brewing' },
  { angle: 90, tag: 'Packaging', headline: 'In-House PET Lines' },
  { angle: 180, tag: 'Origin', headline: '100% Made in Tanzania' },
];

export const AboutSection: React.FC<{
  onNavigate: (page: PageRoute) => void;
}> = ({ onNavigate }) => {
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [statPaused, setStatPaused] = useState(false);
  const [activeBullet, setActiveBullet] = useState(0);

  const darkBannerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: darkBannerRef,
    offset: ['start end', 'end start'],
  });
  const dialParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  // Auto-cycle synchronized stat + orbital telemetry readout
  useEffect(() => {
    if (statPaused) return;
    const t = window.setInterval(() => {
      setActiveHighlight((prev) => (prev + 1) % KEY_HIGHLIGHT_STATS.length);
    }, 2800);
    return () => window.clearInterval(t);
  }, [statPaused]);

  // Sequentially pulse through the 4 Kibaha manifesto pillars
  useEffect(() => {
    const t = window.setInterval(() => {
      setActiveBullet((prev) => (prev + 1) % INTRO_SECTION.bullets.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, []);

  const currentStat = KEY_HIGHLIGHT_STATS[activeHighlight] ?? KEY_HIGHLIGHT_STATS[0];
  const currentStation = ORBIT_STATIONS[activeHighlight] ?? ORBIT_STATIONS[0];

  return (
    <div id="story" className="overflow-x-clip">
      {/* PART 1: SEAMLESS FOREST-TO-CHARCOAL MOTION-GRAPHICS STORY BEACON */}
      <section
        ref={darkBannerRef}
        className="relative bg-gradient-to-b from-[#132215] via-[#121614] to-[#141517] text-white pt-20 pb-24 sm:pt-28 sm:pb-32 px-5 sm:px-8 overflow-hidden"
      >
        {/* Crisp Architectural Hairline Coordinate Grid (Replaces Washed-Out Background Image) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(247,244,237,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,244,237,0.5) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />

        {/* Ambient Studio Volumetric Lighting */}
        <motion.div
          aria-hidden
          animate={{ opacity: [0.18, 0.34, 0.18], scale: [0.96, 1.12, 0.96] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-[8%] top-[18%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,196,25,0.22)_0%,rgba(15,101,216,0.14)_50%,transparent_75%)] blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl grid gap-14 lg:grid-cols-12 items-center">
          {/* LEFT 7 COLS: Story Statement, Synchronized Metrics & Action */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-[#F5C419] mb-4">
              <motion.span
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-[#F5C419]"
              />
              <span>Our Story • Kibaha, Tanzania</span>
            </div>

            <SplitTextReveal
              lines={[
                { text: 'A Tanzanian Company' },
                { text: 'Built to Last.', serifItalic: true, accent: true },
              ]}
              className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight"
            />

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/78 leading-relaxed pl-4 border-l-2 border-[#E59216]/70">
              From a single facility in Kibaha to a growing portfolio of distinctive brands — Simba
              Beverages is building something that endures. Quality manufacturing, disciplined
              execution, and a deep pride in where we come from.
            </p>

            {/* Synchronized 4-Stat Motion Grid */}
            <div
              onMouseEnter={() => setStatPaused(true)}
              onMouseLeave={() => setStatPaused(false)}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6"
            >
              {KEY_HIGHLIGHT_STATS.map((s, idx) => {
                const isSelected = idx === activeHighlight;
                return (
                  <motion.div
                    key={s.label}
                    onMouseEnter={() => setActiveHighlight(idx)}
                    onClick={() => setActiveHighlight(idx)}
                    animate={{ y: isSelected ? -4 : 0 }}
                    transition={{ duration: 0.35, ease: LUX_EASE }}
                    className={`relative border-t pt-4 cursor-pointer transition-colors ${
                      isSelected ? 'border-[#F5C419]' : 'border-white/15 hover:border-white/40'
                    }`}
                  >
                    {isSelected && !statPaused && (
                      <motion.span
                        key={`stat-bar-${idx}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 2.8, ease: 'linear' }}
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left bg-[#F5C419]"
                      />
                    )}
                    <div
                      className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight transition-colors ${
                        isSelected ? 'text-white' : 'text-white/65'
                      }`}
                    >
                      {s.numeric !== undefined ? (
                        <>
                          {s.numeric}
                          <span className="font-serif italic font-normal text-[#F5C419]">
                            {s.suffix}
                          </span>
                        </>
                      ) : (
                        <span className={isSelected ? 'text-[#F5C419]' : 'text-[#E59216]/85'}>
                          {s.text}
                        </span>
                      )}
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                        isSelected ? 'text-white/95' : 'text-white/50'
                      }`}
                    >
                      {s.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <MagneticButton variant="amber" onClick={() => onNavigate('about')}>
                Read Our Story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              <button
                type="button"
                onClick={() => onNavigate('manufacturing')}
                className="font-mono text-xs uppercase tracking-[0.18em] text-white/70 hover:text-[#F5C419] transition-colors cursor-pointer"
              >
                Kibaha Hub →
              </button>
            </div>
          </div>

          {/* RIGHT 5 COLS: BESPOKE KIBAHA BEACON ORBITAL TELEMETRY SCULPTURE */}
          <motion.div
            style={{ y: dialParallaxY }}
            onMouseEnter={() => setStatPaused(true)}
            onMouseLeave={() => setStatPaused(false)}
            className="lg:col-span-5 relative flex flex-col items-center justify-center py-4 will-change-transform"
          >
            <div className="relative h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] flex items-center justify-center">
              {/* Expanding Beacon Radar Ripples */}
              {[0, 1].map((wave) => (
                <motion.div
                  key={wave}
                  aria-hidden
                  animate={{ scale: [0.55, 1.15], opacity: [0.45, 0] }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    delay: wave * 1.9,
                    ease: 'easeOut',
                  }}
                  className="pointer-events-none absolute inset-4 rounded-full border border-[#F5C419]/35"
                />
              ))}

              {/* Rotating Vector Compass SVG */}
              <svg
                viewBox="0 0 320 320"
                className="h-full w-full overflow-visible"
                aria-label="Simba Beverages Kibaha origin telemetry dial"
              >
                <motion.circle
                  cx="160"
                  cy="160"
                  r="142"
                  fill="none"
                  stroke="rgba(255,255,255,0.10)"
                  strokeDasharray="3 7"
                  animate={{ rotate: 360 }}
                  style={{ transformOrigin: '160px 160px' }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                />

                <motion.circle
                  cx="160"
                  cy="160"
                  r="112"
                  fill="none"
                  stroke="rgba(245,196,25,0.28)"
                  strokeWidth="1.2"
                  strokeDasharray="36 18 8 18"
                  animate={{ rotate: -360 }}
                  style={{ transformOrigin: '160px 160px' }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                />

                {/* Animated Orbital Pointer Sweeping to Active Stat Station */}
                <motion.g
                  animate={{ rotate: currentStation.angle + 90 }}
                  style={{ transformOrigin: '160px 160px' }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                >
                  <line
                    x1="160"
                    y1="160"
                    x2="160"
                    y2="18"
                    stroke="rgba(245,196,25,0.55)"
                    strokeWidth="1.2"
                    strokeDasharray="3 4"
                  />
                  <circle cx="160" cy="18" r="5.5" fill="#F5C419" />
                  <circle
                    cx="160"
                    cy="18"
                    r="11"
                    fill="none"
                    stroke="rgba(245,196,25,0.45)"
                    strokeWidth="1"
                  />
                </motion.g>

                {/* 4 Interactive Cardinal Station Dots */}
                {ORBIT_STATIONS.map((st, idx) => {
                  const rad = (st.angle * Math.PI) / 180;
                  const cx = 160 + 142 * Math.cos(rad);
                  const cy = 160 + 142 * Math.sin(rad);
                  const active = idx === activeHighlight;
                  return (
                    <circle
                      key={st.tag}
                      cx={cx}
                      cy={cy}
                      r={active ? 4.5 : 3}
                      fill={active ? '#F5C419' : 'rgba(255,255,255,0.35)'}
                      className="cursor-pointer"
                      onClick={() => setActiveHighlight(idx)}
                    />
                  );
                })}
              </svg>

              {/* Center Official SBL Medallion */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <SimbaLogoMark size={78} />
              </div>
            </div>

            {/* Clean Unboxed Telemetry Callout Synced to Active Stat */}
            <div className="mt-2 min-h-[54px] text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStation.headline}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: LUX_EASE }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5C419]">
                    0{activeHighlight + 1} • {currentStation.tag}
                  </div>
                  <div className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                    {currentStat.numeric !== undefined
                      ? `${currentStat.numeric}${currentStat.suffix ?? ''} ${currentStat.label}`
                      : currentStation.headline}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PART 2: KINETIC EDITORIAL MANIFESTO ("CRAFTED TO ENDURE.") */}
      <section className="relative bg-[#F7F4ED] text-[#141517] py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Arched Kinetic Stage with Orbiting Architectural Ring */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[430px] sm:w-[430px] rounded-full border border-dashed border-[#E59216]/35"
            />
            <motion.div
              aria-hidden
              animate={{ rotate: -360 }}
              transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute h-[380px] w-[380px] sm:h-[470px] sm:w-[470px] rounded-full border border-[#0F65D8]/15"
            />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-[360px] aspect-[3/4] rounded-t-[180px] rounded-b-[28px] overflow-hidden bg-[#141517] shadow-[0_28px_70px_rgba(20,21,23,0.18)]"
            >
              <motion.img
                src={INTRO_SECTION.image}
                alt={INTRO_SECTION.imageAlt}
                animate={{ scale: [1.02, 1.09, 1.02] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-full object-cover object-[50%_20%] will-change-transform"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141517]/60 via-transparent to-transparent"
              />
            </motion.div>
          </div>

          {/* Right Unboxed Kinetic Timeline Copy */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#E59216] mb-3">
              {INTRO_SECTION.eyebrow}
            </div>
            <SplitTextReveal
              lines={[
                { text: 'Rooted in Kibaha.' },
                { text: 'Crafted to Endure.', serifItalic: true, accent: true },
              ]}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141517]"
            />

            <div className="mt-6 space-y-4 text-base text-[#3A3D42] leading-relaxed">
              {INTRO_SECTION.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Sequential Motion-Graphics Pillar Timeline (Zero Boxed Lists) */}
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
