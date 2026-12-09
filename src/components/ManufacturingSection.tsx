import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MANUFACTURING_SECTION_COPY, type PageRoute } from '../data/simbaOriginalData';
import { LUX_EASE, MagneticButton, SplitTextReveal } from './motion/MotionPrimitives';

const PROCESS_TAGS = [
  'Beverage Processing',
  'Blending & Fermentation',
  'PET Preform Molding',
  'In-House Bottle Blowing',
  'Hygienic Filling',
  'Quality Control',
];

const PANEL_FEATHER =
  'radial-gradient(ellipse 47% 49% at 50% 50%, #000 72%, rgba(0,0,0,0.65) 86%, rgba(0,0,0,0.14) 95%, transparent 99%)';

export const ManufacturingSection: React.FC<{
  onNavigate: (page: PageRoute) => void;
}> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const colOneY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const colTwoY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      id="manufacturing"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#141517] text-[#F7F4ED] pt-24 pb-20 sm:pt-32 sm:pb-24 px-5 sm:px-8"
    >
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.16, 1], opacity: [0.16, 0.28, 0.16] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-[#0F65D8]/24 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl grid gap-14 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5C419] mb-4">
            {MANUFACTURING_SECTION_COPY.eyebrow}
          </div>
          <SplitTextReveal
            lines={[
              { text: 'FROM PRODUCTION TO PACKAGING —' },
              { text: 'Under One Vision.', serifItalic: true, accent: true },
            ]}
            className="font-condensed text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em]"
          />

          <div className="mt-6 space-y-4 text-base text-white/80 leading-relaxed">
            {MANUFACTURING_SECTION_COPY.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-9">
            <MagneticButton variant="amber" onClick={() => onNavigate('manufacturing')}>
              Explore Manufacturing
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
          </div>
        </div>

        {/* Right Stepped Scroll-Parallax Dual Exhibition (Zero AI Hub Wireframes) */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-5 sm:gap-7 items-center">
          {/* Column 1: Moves Upward on Scroll */}
          <motion.div
            style={{ y: colOneY }}
            className="relative rounded-[28px] bg-[#1A1E24] p-5 sm:p-6 overflow-hidden border border-white/10 will-change-transform"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5C419] mb-3">
              01 • Processing
            </div>
            <div
              className="relative h-64 sm:h-80 w-full flex items-center justify-center overflow-hidden p-2"
              style={{
                WebkitMaskImage: PANEL_FEATHER,
                maskImage: PANEL_FEATHER,
              }}
            >
              <motion.img
                src="/images/simba/img-11.jpg"
                alt="Beverage Processing and Blending — Kingston Reserve"
                animate={{ scale: [0.96, 1.0, 0.96] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-full object-contain will-change-transform"
              />
            </div>
            <div className="mt-3 font-display text-lg font-bold text-white">
              Beverage Formulation
            </div>
            <p className="mt-1 text-xs text-white/60 leading-relaxed">
              Multi-category blending, fermentation & bottling precision.
            </p>
          </motion.div>

          {/* Column 2: Moves Downward in Opposition */}
          <motion.div
            style={{ y: colTwoY }}
            className="relative rounded-[28px] bg-[#18221A] p-5 sm:p-6 overflow-hidden border border-white/10 mt-8 sm:mt-14 will-change-transform"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5C419] mb-3">
              02 • Packaging
            </div>
            <div
              className="relative h-64 sm:h-80 w-full flex items-center justify-center overflow-hidden p-2"
              style={{
                WebkitMaskImage: PANEL_FEATHER,
                maskImage: PANEL_FEATHER,
              }}
            >
              <motion.img
                src="/images/simba/img-05.jpg"
                alt="In-House PET Packaging — Mentos Gin"
                animate={{ scale: [0.96, 1.0, 0.96] }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.6,
                }}
                className="h-full w-full object-contain will-change-transform"
              />
            </div>
            <div className="mt-3 font-display text-lg font-bold text-white">
              In-House PET Lines
            </div>
            <p className="mt-1 text-xs text-white/60 leading-relaxed">
              Preform manufacturing & finished bottle presentation.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Clean Editorial Process Ribbon Flowing Below */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: LUX_EASE }}
        className="relative z-10 mt-20 border-t border-white/10 pt-6 overflow-hidden"
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
          className="flex w-max items-center whitespace-nowrap gap-10 pr-10 will-change-transform"
        >
          {[...PROCESS_TAGS, ...PROCESS_TAGS, ...PROCESS_TAGS].map((tag, i) => (
            <div key={`${tag}-${i}`} className="flex items-center gap-10">
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-white/60">
                {tag}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5C419]" />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
