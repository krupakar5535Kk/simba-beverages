import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Cog,
  Droplets,
  PackageCheck,
  Search,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  QUALITY_PILLARS,
  QUALITY_SECTION_COPY,
} from '../data/simbaOriginalData';
import { LUX_EASE, SplitTextReveal } from './motion/MotionPrimitives';

const QUALITY_ICONS = [Cog, Target, PackageCheck, Droplets, Search, TrendingUp];

export const QualitySection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // Continuous radar sweep across the 2x3 quality calibration matrix
  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % QUALITY_PILLARS.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, [paused]);

  return (
    <section
      id="quality"
      className="relative bg-[#F7F4ED] text-[#141517] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#141517]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#141517]/12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#E59216] mb-3">
              {QUALITY_SECTION_COPY.eyebrow}
            </div>
            <SplitTextReveal
              lines={[
                { text: 'Quality Begins Before' },
                { text: 'Production Starts.', serifItalic: true, accent: true },
              ]}
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#141517]"
            />
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#3A3D42] leading-relaxed">
            {QUALITY_SECTION_COPY.intro}
          </p>
        </div>

        {/* 2x3 Unboxed Motion-Graphics Radar Matrix */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-[#141517]/12"
        >
          {QUALITY_PILLARS.map((pillar, idx) => {
            const Icon = QUALITY_ICONS[idx % QUALITY_ICONS.length];
            const isActive = idx === activeIdx;

            return (
              <motion.div
                key={pillar.index}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.5, ease: LUX_EASE }}
                className="relative border-r border-b border-[#141517]/12 p-7 sm:p-9 cursor-pointer transition-colors"
              >
                {/* Sliding Radar Spotlight Fill */}
                {isActive && (
                  <motion.div
                    layoutId="sbl-quality-radar-cell"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="pointer-events-none absolute inset-0 bg-[#141517]"
                  />
                )}

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div className="flex items-center justify-between gap-4 mb-10">
                    <motion.span
                      animate={isActive ? { rotate: [0, 12, 0] } : { rotate: 0 }}
                      transition={{ duration: 0.6, ease: LUX_EASE }}
                      className={`inline-flex h-10 w-10 items-center justify-center transition-colors ${
                        isActive ? 'text-[#F5C419]' : 'text-[#0F65D8]'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </motion.span>
                    <span
                      className={`font-condensed text-4xl font-extrabold transition-colors ${
                        isActive ? 'text-[#F5C419]' : 'text-[#141517]/18'
                      }`}
                    >
                      {pillar.index}
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`font-display text-2xl font-bold transition-colors ${
                        isActive ? 'text-white' : 'text-[#141517]'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed transition-colors ${
                        isActive ? 'text-white/80' : 'text-[#3A3D42]'
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>

                  {/* Active Sweep Timer Bar */}
                  <div className="mt-7 h-[2px] w-full bg-current/10 overflow-hidden">
                    {isActive && !paused && (
                      <motion.div
                        key={`q-sweep-${pillar.index}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 2.6, ease: 'linear' }}
                        className="h-full origin-left bg-[#F5C419]"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
