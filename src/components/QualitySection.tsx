import React from 'react';
import { motion } from 'motion/react';
import {
  QUALITY_PILLARS,
  QUALITY_SECTION_COPY,
} from '../data/simbaOriginalData';
import { LUX_EASE, SplitTextReveal } from './motion/MotionPrimitives';

export const QualitySection: React.FC = () => {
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

        {/* Clean Editorial Unboxed 3-Column Hairline Motion Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
          {QUALITY_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.55, ease: LUX_EASE }}
              whileHover={{ y: -5 }}
              className="group relative pt-6"
            >
              {/* Animated Top Hairline Rule Reveal + Hover Accent Expand */}
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.7, ease: LUX_EASE }}
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] origin-left bg-[#141517]/18"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#E59216] transition-all duration-500 group-hover:w-full"
              />

              <div className="flex items-baseline justify-between gap-4 mb-5">
                <span className="font-condensed text-5xl font-extrabold text-[#141517]/15 group-hover:text-[#E59216] transition-colors">
                  {pillar.index}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0F65D8]">
                  SBL Standard
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#141517] group-hover:text-[#0F65D8] transition-colors">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#3A3D42] leading-relaxed">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
