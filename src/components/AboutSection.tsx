import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  INTRO_SECTION,
  KEY_HIGHLIGHT_STATS,
  type PageRoute,
} from '../data/simbaOriginalData';
import {
  MagneticButton,
  SplitTextReveal,
  StatFigure,
} from './motion/MotionPrimitives';

export const AboutSection: React.FC<{
  onNavigate: (page: PageRoute) => void;
}> = ({ onNavigate }) => {
  const [activeBullet, setActiveBullet] = useState(0);
  const darkBannerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: darkBannerRef,
    offset: ['start end', 'end start'],
  });
  const bgTypographyX = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  // Sequentially pulse through the 4 Kibaha pillars like an explainer motion track
  useEffect(() => {
    const t = window.setInterval(() => {
      setActiveBullet((prev) => (prev + 1) % INTRO_SECTION.bullets.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div id="story" className="overflow-x-clip">
      {/* PART 1: DARK CINEMA STORY MANIFESTO + SINGLE VERIFIED STAT STRIP */}
      <section
        ref={darkBannerRef}
        className="relative bg-[#141517] text-white py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
      >
        <motion.div
          aria-hidden
          animate={{ scale: [1.02, 1.1, 1.02], x: [-14, 14, -14] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-16 will-change-transform"
          style={{ backgroundImage: 'url(/images/simba/img-04.jpg)' }}
        />

        {/* Scroll-Driven Kinetic Backdrop Typography */}
        <motion.div
          aria-hidden
          style={{ x: bgTypographyX }}
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 font-condensed text-[18vw] font-extrabold uppercase tracking-tight leading-none text-white/[0.03] whitespace-nowrap will-change-transform"
        >
          TANZANIA • KIBAHA • SIMBA BEVERAGES
        </motion.div>

        <motion.div
          aria-hidden
          animate={{ opacity: [0.18, 0.36, 0.18], scale: [1, 1.18, 1] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-20 right-[12%] h-72 w-72 rounded-full bg-[#F5C419]/20 blur-[110px]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141517] via-[#141517]/90 to-[#0F65D8]/16" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-8">
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5C419] mb-4">
                Our Story
              </div>
              <SplitTextReveal
                lines={[
                  { text: 'A Tanzanian Company' },
                  { text: 'Built to Last.', serifItalic: true, accent: true },
                ]}
                className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight"
              />
              <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
                From a single facility in Kibaha to a growing portfolio of distinctive brands — Simba
                Beverages is building something that endures. Quality manufacturing, disciplined
                execution, and a deep pride in where we come from.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <MagneticButton variant="amber" onClick={() => onNavigate('about')}>
                Read Our Story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </div>

          {/* Single Non-Duplicated Key Highlights Strip */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-6">
            {KEY_HIGHLIGHT_STATS.map((s) => (
              <StatFigure
                key={s.label}
                numeric={s.numeric}
                suffix={s.suffix}
                text={s.text}
                label={s.label}
                light
              />
            ))}
          </div>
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
