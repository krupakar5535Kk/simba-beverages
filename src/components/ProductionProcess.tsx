import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { PRODUCTION_STEPS } from '../data/simbaOriginalData';
import { SplitTextReveal } from './motion/MotionPrimitives';

const PROCESS_FEATHER =
  'radial-gradient(ellipse 47% 49% at 50% 50%, #000 72%, rgba(0,0,0,0.65) 86%, rgba(0,0,0,0.14) 95%, transparent 99%)';

export const ProductionProcess: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-76%']);
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(
      PRODUCTION_STEPS.length - 1,
      Math.max(0, Math.floor(v * PRODUCTION_STEPS.length))
    );
    if (next !== activeIdx) setActiveIdx(next);
  });

  const jumpTo = (idx: number) => {
    setActiveIdx(idx);
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const maxScroll = trackRef.current.offsetHeight - window.innerHeight;
    const ratio = idx / Math.max(1, PRODUCTION_STEPS.length - 1);
    window.scrollTo({ top: top + maxScroll * ratio, behavior: 'smooth' });
  };

  return (
    <section id="process" className="bg-[#EDE7DA] text-[#141517]">
      {/* Desktop Pinned Horizontal Scroll Choreography */}
      <div ref={trackRef} className="hidden lg:block relative h-[270vh]">
        <div className="sticky top-0 h-screen flex flex-col justify-between overflow-hidden pt-24 pb-10 px-8">
          <div className="mx-auto max-w-7xl w-full flex items-end justify-between gap-8">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-3">
                Our Production Process
              </div>
              <SplitTextReveal
                lines={[
                  { text: 'FROM RAW MATERIALS' },
                  { text: 'to Distribution.', serifItalic: true, accent: true },
                ]}
                className="font-condensed text-4xl xl:text-6xl font-extrabold uppercase tracking-[-0.02em] text-[#141517]"
              />
            </div>

            <div className="text-right">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#5A5D63]">
                Stage
              </div>
              <div className="font-display text-3xl font-bold text-[#141517]">
                0{activeIdx + 1}{' '}
                <span className="font-serif italic font-normal text-[#0F65D8]">
                  / 0{PRODUCTION_STEPS.length}
                </span>
              </div>
            </div>
          </div>

          <div className="my-auto w-full overflow-visible">
            <motion.div
              style={{ x }}
              className="flex gap-7 pl-[max(2rem,calc((100vw-80rem)/2))] pr-24 will-change-transform"
            >
              {PRODUCTION_STEPS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <motion.article
                    key={item.step}
                    animate={{
                      y: isActive ? -6 : 0,
                      scale: isActive ? 1.02 : 0.985,
                    }}
                    transition={{ duration: 0.4 }}
                    className={`shrink-0 w-[390px] rounded-[28px] p-6 overflow-hidden transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#141517] text-white shadow-[0_28px_65px_rgba(20,21,23,0.22)]'
                        : 'bg-[#1C1E22]/92 text-white/85'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5C419]">
                        Stage {item.step}
                      </span>
                      <span className="font-condensed text-3xl font-extrabold text-white/15">
                        {item.step}
                      </span>
                    </div>

                    <div
                      className="relative h-52 w-full flex items-center justify-center overflow-hidden mb-4"
                      style={{
                        WebkitMaskImage: PROCESS_FEATHER,
                        maskImage: PROCESS_FEATHER,
                      }}
                    >
                      <motion.img
                        src={item.image}
                        alt={item.title}
                        loading="eager"
                        animate={{ scale: [0.97, 1.04, 0.97] }}
                        transition={{
                          duration: 9 + (idx % 3) * 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="h-full w-full object-contain will-change-transform"
                      />
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/75 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>

          <div className="mx-auto max-w-7xl w-full space-y-4">
            <div className="relative h-[2px] w-full bg-[#141517]/12 overflow-hidden">
              <motion.div style={{ scaleX: barScale }} className="h-full origin-left bg-[#0F65D8]" />
              <motion.div
                aria-hidden
                animate={{ x: ['-20%', '120%'] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute top-0 left-0 h-full w-28 bg-gradient-to-r from-transparent via-[#F5C419] to-transparent"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              {PRODUCTION_STEPS.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`text-left transition-opacity cursor-pointer ${
                    idx === activeIdx ? 'opacity-100' : 'opacity-50 hover:opacity-85'
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#E59216] mr-1.5">{s.step}</span>
                  <span className="text-xs font-semibold text-[#141517]">{s.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Swipe Track */}
      <div className="lg:hidden py-20 px-5 sm:px-8">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-3">
          Our Production Process
        </div>
        <SplitTextReveal
          lines={[
            { text: 'From Raw Materials' },
            { text: 'to Distribution.', serifItalic: true, accent: true },
          ]}
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141517] mb-8"
        />

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4">
          {PRODUCTION_STEPS.map((item) => (
            <article
              key={item.step}
              className="snap-start shrink-0 w-[82vw] sm:w-[340px] rounded-[26px] bg-[#141517] text-white p-6 overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] text-[#F5C419] uppercase tracking-wider">
                  Stage {item.step}
                </span>
                <span className="font-condensed text-2xl font-extrabold text-white/20">
                  {item.step}
                </span>
              </div>
              <div
                className="relative h-48 overflow-hidden mb-4 flex items-center justify-center"
                style={{
                  WebkitMaskImage: PROCESS_FEATHER,
                  maskImage: PROCESS_FEATHER,
                }}
              >
                <motion.img
                  src={item.image}
                  alt={item.title}
                  loading="eager"
                  animate={{ scale: [0.97, 1.04, 0.97] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-full object-contain will-change-transform"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-white/75 leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
