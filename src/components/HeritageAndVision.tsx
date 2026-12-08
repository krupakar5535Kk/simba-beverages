import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  CORE_VALUES,
  OUR_VISION,
  PROUDLY_TANZANIAN,
  type PageRoute,
} from '../data/simbaOriginalData';
import {
  LUX_EASE,
  MagneticButton,
  SplitTextReveal,
} from './motion/MotionPrimitives';

export const HeritageAndVision: React.FC<{
  onNavigate: (page: PageRoute) => void;
}> = ({ onNavigate }) => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const bgScale = useTransform(scrollYProgress, [0, 0.6, 1], [1.12, 1.03, 1.08]);
  const bannerWordX = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  const { scrollYProgress: valuesProgress } = useScroll({
    target: valuesRef,
    offset: ['start end', 'end start'],
  });
  const waveEven = useTransform(valuesProgress, [0, 1], [14, -14]);
  const waveOdd = useTransform(valuesProgress, [0, 1], [-14, 14]);

  return (
    <div id="heritage" className="overflow-x-clip">
      {/* Proudly Tanzanian Banner With Scroll Typography Sweep */}
      <section
        ref={bannerRef}
        className="relative bg-[#141517] text-[#F7F4ED] py-28 sm:py-36 px-5 sm:px-8 overflow-hidden"
      >
        <motion.div aria-hidden style={{ scale: bgScale }} className="pointer-events-none absolute inset-0">
          <motion.img
            src={PROUDLY_TANZANIAN.image}
            alt=""
            animate={{ scale: [1.02, 1.1, 1.02], x: [-12, 12, -12] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full object-cover opacity-20 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#141517] via-[#141517]/86 to-[#141517]" />
        </motion.div>

        <motion.div
          aria-hidden
          style={{ x: bannerWordX }}
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 font-condensed text-[20vw] font-extrabold uppercase leading-none text-white/[0.03] whitespace-nowrap will-change-transform"
        >
          PROUDLY TANZANIAN • AFRICA
        </motion.div>

        <div className="relative z-10 mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C419] mb-4">
              {PROUDLY_TANZANIAN.eyebrow}
            </div>
            <SplitTextReveal
              lines={[
                { text: 'Proudly Tanzanian.' },
                { text: 'Built for Africa.', serifItalic: true, accent: true },
              ]}
              className="font-display text-4xl sm:text-6xl font-bold tracking-tight"
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              {PROUDLY_TANZANIAN.body}
            </p>
            <MagneticButton variant="amber" onClick={() => onNavigate('about')}>
              Our Story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Our Vision Orbital Kinetic Band */}
      <section className="relative overflow-hidden bg-[#F7F4ED] text-[#141517] py-24 sm:py-32 px-5 sm:px-8 border-b border-[#141517]/10">
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E59216]/25"
        />
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.18, 1], opacity: [0.16, 0.3, 0.16] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C419]/22 blur-[110px]"
        />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-4">
            {OUR_VISION.eyebrow}
          </div>
          <SplitTextReveal
            lines={[
              { text: 'Building a Beverage Company' },
              { text: 'for Tomorrow.', serifItalic: true, accent: true },
            ]}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#141517] flex flex-col items-center"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: LUX_EASE }}
            className="mt-7 mx-auto max-w-3xl text-lg sm:text-xl text-[#3A3D42] leading-relaxed"
          >
            {OUR_VISION.body}
          </motion.p>
        </div>
      </section>

      {/* Core Values Opposing-Wave Parallax Grid */}
      <section ref={valuesRef} className="bg-[#EDE7DA] text-[#141517] py-24 sm:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-3">
              What We Stand For
            </div>
            <SplitTextReveal
              lines={[
                { text: 'Our Core' },
                { text: 'Values.', serifItalic: true, accent: true },
              ]}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141517]"
            />
          </div>

          <div className="lg:col-span-8 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {CORE_VALUES.map((val, idx) => (
              <motion.div
                key={val.index}
                style={{ y: idx % 2 === 0 ? waveEven : waveOdd }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.6, ease: LUX_EASE }}
                className="relative border-t border-[#141517]/15 pt-6 will-change-transform group"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#E59216] transition-all duration-500 group-hover:w-full"
                />
                <div className="font-mono text-xs text-[#0F65D8] font-bold mb-2">{val.index}</div>
                <h3 className="font-display text-2xl font-bold text-[#141517]">{val.title}</h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#3A3D42] leading-relaxed">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
