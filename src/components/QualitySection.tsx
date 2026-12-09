import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  QUALITY_PILLARS,
  QUALITY_SECTION_COPY,
} from '../data/simbaOriginalData';
import { LUX_EASE, SplitTextReveal } from './motion/MotionPrimitives';

export const QualitySection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  // Continuous gentle rhythm spotlight across quality pillars without freezing on hover
  useEffect(() => {
    const t = window.setTimeout(() => {
      setActiveIdx((curr) => (curr + 1) % QUALITY_PILLARS.length);
    }, 3200);
    return () => window.clearTimeout(t);
  }, [activeIdx]);

  return (
    <section
      id="quality"
      className="relative bg-[#F7F4ED] text-[#141517] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#141517]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#E59216] mb-3">
              {QUALITY_SECTION_COPY.eyebrow}
            </div>
            <SplitTextReveal
              lines={[
                { text: 'QUALITY BEGINS BEFORE' },
                { text: 'Production Starts.', serifItalic: true, accent: true },
              ]}
              className="font-condensed text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold uppercase tracking-[-0.02em] text-[#141517]"
            />
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#3A3D42] leading-relaxed">
            {QUALITY_SECTION_COPY.intro}
          </p>
        </div>

        {/* Synchronized Editorial Unboxed 3-Column Hairline Motion Ledger */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
          {QUALITY_PILLARS.map((pillar, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.article
                key={pillar.index}
                onClick={() => setActiveIdx(idx)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.55, ease: LUX_EASE }}
                whileHover={{ y: -5 }}
                className="group relative pt-6 cursor-pointer"
              >
                {/* Animated Top Hairline Rule + Shared Spotlight Gold Beam */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-[#141517]/14"
                />
                {isActive && (
                  <motion.span
                    layoutId="quality-active-beam"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2.5px] bg-[#E59216]"
                  />
                )}

                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <span
                    className={`font-condensed text-5xl font-extrabold transition-colors duration-300 ${
                      isActive
                        ? 'text-[#E59216]'
                        : 'text-[#141517]/18 group-hover:text-[#141517]/45'
                    }`}
                  >
                    {pillar.index}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                      isActive ? 'text-[#0F65D8] font-bold' : 'text-[#5A5D63]'
                    }`}
                  >
                    SBL Standard
                  </span>
                </div>

                <h3
                  className={`font-condensed text-3xl font-extrabold uppercase tracking-tight transition-colors ${
                    isActive
                      ? 'text-[#0F65D8]'
                      : 'text-[#141517] group-hover:text-[#0F65D8]'
                  }`}
                >
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#3A3D42] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
