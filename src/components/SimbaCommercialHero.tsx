import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Film, Pause, Play } from 'lucide-react';
import {
  HERO_SHOWCASE_BRANDS,
  type PageRoute,
} from '../data/simbaOriginalData';
import { LUX_EASE, MagneticButton } from './motion/MotionPrimitives';
import { SblVideoIntro } from './SblVideoIntro';

const SLIDE_DURATION_MS = 4800;

interface SimbaCommercialHeroProps {
  onNavigate: (page: PageRoute) => void;
  onScrollToMenu: () => void;
  activeBrandIndex: number;
  onChangeBrandIndex: (next: number) => void;
}

export const SimbaCommercialHero: React.FC<SimbaCommercialHeroProps> = ({
  onNavigate,
  onScrollToMenu,
  activeBrandIndex,
  onChangeBrandIndex,
}) => {
  const [showIntroCurtain, setShowIntroCurtain] = useState(true);
  const [introDefaultMuted, setIntroDefaultMuted] = useState(false);
  const [formatIndex, setFormatIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPointerHovering, setIsPointerHovering] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const activeBrand =
    HERO_SHOWCASE_BRANDS[activeBrandIndex] ?? HERO_SHOWCASE_BRANDS[0];
  const activeFormat =
    activeBrand.formats[formatIndex] ?? activeBrand.formats[0];

  // Reset pack format when sliding to a new beverage
  useEffect(() => {
    setFormatIndex(0);
  }, [activeBrandIndex]);

  const replayIntroFilm = () => {
    // Replaying via user click enables audio directly with browser gesture permission
    setIntroDefaultMuted(false);
    setShowIntroCurtain(true);
  };

  // Preload all verified product photographs for seamless slide transitions
  useEffect(() => {
    HERO_SHOWCASE_BRANDS.forEach((brand) => {
      brand.formats.forEach((fmt) => {
        const img = new Image();
        img.src = fmt.image;
      });
    });
  }, []);

  const stepBrand = useCallback(
    (delta: 1 | -1) => {
      setDirection(delta);
      onChangeBrandIndex(
        (activeBrandIndex + delta + HERO_SHOWCASE_BRANDS.length) %
          HERO_SHOWCASE_BRANDS.length
      );
    },
    [activeBrandIndex, onChangeBrandIndex]
  );

  const selectBrand = (idx: number) => {
    const normalized =
      (idx + HERO_SHOWCASE_BRANDS.length) % HERO_SHOWCASE_BRANDS.length;
    if (normalized === activeBrandIndex) return;
    setDirection(normalized > activeBrandIndex ? 1 : -1);
    onChangeBrandIndex(normalized);
  };

  // Automatic one-by-one Framer Motion brand progression (pauses gently while hovering stage)
  useEffect(() => {
    if (showIntroCurtain || !isPlaying || isPointerHovering) return;

    const timer = window.setTimeout(() => {
      stepBrand(1);
    }, SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [showIntroCurtain, isPlaying, isPointerHovering, stepBrand]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') stepBrand(1);
      else if (e.key === 'ArrowLeft') stepBrand(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepBrand]);

  // Scroll-linked subtle parallax on background watermark & bottle depth
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const watermarkParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bottleParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  // Smooth pointer tilt & magnetic light follow
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), {
    stiffness: 150,
    damping: 26,
  });
  const springY = useSpring(useTransform(my, [-0.5, 0.5], [-12, 12]), {
    stiffness: 150,
    damping: 26,
  });
  const lightX = useSpring(useTransform(mx, [-0.5, 0.5], [32, -32]), {
    stiffness: 120,
    damping: 24,
  });
  const lightY = useSpring(useTransform(my, [-0.5, 0.5], [24, -24]), {
    stiffness: 120,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const titleWords = [activeBrand.serifTitle, activeBrand.boldTitle];

  return (
    <section
      id="showcase-hero"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full overflow-hidden bg-[#122014] text-white flex flex-col justify-between pt-20 pb-5 select-none"
    >
      {/* Dynamic Per-Brand Studio Environment Wash */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`env-${activeBrand.id}`}
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: LUX_EASE }}
          className="pointer-events-none absolute inset-0"
          style={{ background: activeBrand.bgGradient }}
        />
      </AnimatePresence>

      {/* Soft Volumetric Studio Backlight Behind the Bottle */}
      <motion.div
        aria-hidden
        style={{ x: lightX, y: lightY }}
        animate={{ backgroundColor: activeBrand.spotlightGlow, scale: [1, 1.12, 1] }}
        transition={{
          backgroundColor: { duration: 0.85, ease: LUX_EASE },
          scale: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none absolute right-[8%] sm:right-[14%] top-[18%] sm:top-[22%] h-[360px] w-[360px] sm:h-[540px] sm:w-[540px] rounded-full blur-[130px]"
      />

      {/* Colossal Kinetic Backdrop Typography (Unboxed Parallax Layer) */}
      <motion.div
        aria-hidden
        style={{ y: watermarkParallaxY }}
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
      >
        <AnimatePresence mode="sync">
          <motion.span
            key={`wm-${activeBrand.id}`}
            initial={{ opacity: 0, x: direction * 90, scale: 0.95 }}
            animate={{ opacity: 1, x: [0, -14, 0], scale: 1 }}
            exit={{ opacity: 0, x: direction * -90, scale: 1.04 }}
            transition={{
              opacity: { duration: 0.7, ease: LUX_EASE },
              scale: { duration: 0.75, ease: LUX_EASE },
              x: { duration: 11, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="font-condensed text-[23vw] sm:text-[18vw] lg:text-[240px] font-extrabold uppercase tracking-[-0.03em] leading-none text-white/[0.06] whitespace-nowrap will-change-transform"
          >
            {activeBrand.watermark}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      {/* Main Clean Unboxed 2-Column One-by-One Motion Stage */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.14}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50) stepBrand(1);
          else if (info.offset.x > 50) stepBrand(-1);
        }}
        className="relative z-20 flex-1 flex items-center px-5 sm:px-10 lg:px-14 py-4 cursor-grab active:cursor-grabbing"
      >
        <div className="mx-auto max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-8 lg:gap-10">
          {/* LEFT EDITORIAL COLUMN — Pure Unboxed Animated Typography */}
          <div className="md:col-span-6 lg:col-span-6 order-2 md:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={`editorial-${activeBrand.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: direction * -28, transition: { duration: 0.35, ease: LUX_EASE } }}
                className="space-y-4 sm:space-y-5 max-w-xl"
              >
                {/* Eyebrow Line Wipe */}
                <motion.div
                  initial={{ opacity: 0, x: direction * 26 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.04, ease: LUX_EASE }}
                  className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5C419]"
                >
                  <span>
                    {activeBrand.index} / 0{HERO_SHOWCASE_BRANDS.length}
                  </span>
                  <span className="h-[1px] w-8 bg-[#F5C419]/60" />
                  <span>{activeBrand.categoryLabel}</span>
                </motion.div>

                {/* Masked Word-by-Word Kinetic Headline */}
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.2rem] font-extrabold tracking-tight leading-[0.98]">
                  {titleWords.map((word, wIdx) => (
                    <span
                      key={`${activeBrand.id}-w-${wIdx}`}
                      className="inline-block overflow-hidden pr-[0.22em] pb-[0.06em] align-bottom"
                    >
                      <motion.span
                        initial={{ y: '112%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.72,
                          delay: 0.08 + wIdx * 0.08,
                          ease: LUX_EASE,
                        }}
                        className={`inline-block will-change-transform ${
                          wIdx === 0
                            ? 'font-serif italic font-normal text-[#F5C419] pr-1'
                            : 'text-white'
                        }`}
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                {/* Kinetic Subhead */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: LUX_EASE }}
                  className="font-condensed text-lg sm:text-2xl font-bold uppercase tracking-[0.18em] text-white/90"
                >
                  {activeBrand.subhead}
                </motion.div>

                {/* Concise Authentic Description */}
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.24, ease: LUX_EASE }}
                  className="text-sm sm:text-base lg:text-lg text-white/75 leading-relaxed max-w-lg"
                >
                  {activeBrand.description}
                </motion.p>

                {/* Pure Hairline Spec Row (Zero Boxes) */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.3, ease: LUX_EASE }}
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-white/14 py-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-white/80"
                >
                  <span>{activeBrand.traits[0]}</span>
                  <span className="text-white/30">/</span>
                  <span>{activeBrand.traits[1]}</span>
                  <span className="text-white/30">/</span>
                  <span className="text-[#F5C419] font-semibold">
                    {activeBrand.abvLabel}
                  </span>
                  <span className="text-white/30">/</span>
                  <span>Kibaha, Tanzania</span>
                </motion.div>

                {/* Clean Inline Pack Selector (No Box) + Primary Action */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.36, ease: LUX_EASE }}
                  className="pt-2 space-y-4"
                >
                  <div className="flex flex-wrap items-center gap-5">
                    <MagneticButton variant="amber" onClick={onScrollToMenu}>
                      Explore Portfolio
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/75 hover:text-[#F5C419] transition-colors cursor-pointer"
                    >
                      Sales Enquiry →
                    </button>
                  </div>

                  {activeBrand.formats.length > 1 && (
                    <div
                      className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em]"
                      role="group"
                      aria-label="Bottle pack formats"
                    >
                      {activeBrand.formats.map((fmt, fIdx) => {
                        const selected = fIdx === formatIndex;
                        return (
                          <button
                            key={fmt.label}
                            type="button"
                            onClick={() => setFormatIndex(fIdx)}
                            className={`relative py-1 transition-colors cursor-pointer ${
                              selected
                                ? 'text-[#F5C419] font-bold'
                                : 'text-white/55 hover:text-white'
                            }`}
                          >
                            <span>{fmt.label}</span>
                            {selected && (
                              <motion.span
                                layoutId="hero-format-underline"
                                transition={{
                                  type: 'spring',
                                  stiffness: 420,
                                  damping: 32,
                                }}
                                className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#F5C419]"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT / CENTER BOTTLE VISUAL — Borderless Feathered Studio Photography */}
          <div
            onMouseEnter={() => setIsPointerHovering(true)}
            onMouseLeave={() => setIsPointerHovering(false)}
            className="md:col-span-6 lg:col-span-6 order-1 md:order-2 relative flex items-center justify-center"
          >
            {/* Ambient Stage Floor Shadow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-2 h-10 w-56 sm:w-72 rounded-full bg-black/50 blur-2xl"
            />

            <motion.div
              style={{ x: springX, y: springY }}
              className="relative w-full flex items-center justify-center"
            >
              <motion.div
                style={{ y: bottleParallaxY }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex items-center justify-center will-change-transform"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`bottle-slide-${activeBrand.id}-${activeFormat.image}`}
                    custom={direction}
                    initial={{
                      opacity: 0,
                      x: direction * 96,
                      scale: 0.9,
                      filter: 'blur(6px)',
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      scale: 1,
                      filter: 'blur(0px)',
                    }}
                    exit={{
                      opacity: 0,
                      x: direction * -96,
                      scale: 0.92,
                      filter: 'blur(6px)',
                    }}
                    transition={{
                      duration: 0.78,
                      ease: LUX_EASE,
                    }}
                    className="relative w-[290px] sm:w-[390px] md:w-[400px] lg:w-[490px] aspect-[3/4] flex items-center justify-center overflow-hidden"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(ellipse 46% 48% at 50% 50%, #000 44%, rgba(0,0,0,0.72) 66%, rgba(0,0,0,0.2) 86%, transparent 99%)',
                      maskImage:
                        'radial-gradient(ellipse 46% 48% at 50% 50%, #000 44%, rgba(0,0,0,0.72) 66%, rgba(0,0,0,0.2) 86%, transparent 99%)',
                    }}
                  >
                    <motion.img
                      src={activeFormat.image}
                      alt={`${activeBrand.name} — ${activeFormat.label}`}
                      animate={{ scale: [0.97, 1.02, 0.97] }}
                      transition={{
                        duration: 9.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="h-full w-full object-contain object-center will-change-transform"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* MINIMAL UNBOXED BOTTOM SLIDER TIMELINE & PROGRESS BAR */}
      <div className="relative z-30 mx-auto max-w-7xl w-full px-5 sm:px-10 lg:px-14">
        {/* Continuous Hairline Clip Progress */}
        <div className="h-[1.5px] w-full bg-white/15 overflow-hidden mb-3.5">
          {isPlaying && !isPointerHovering && !showIntroCurtain ? (
            <motion.div
              key={`timeline-${activeBrand.id}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
              className="h-full origin-left bg-[#F5C419]"
            />
          ) : (
            <div className="h-full w-1/3 bg-[#F5C419]/60" />
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          {/* Clean Numbered Brand Switcher Strip (No Boxes) */}
          <div className="flex items-center gap-3 lg:gap-4 overflow-x-auto no-scrollbar py-1">
            {HERO_SHOWCASE_BRANDS.map((brand, idx) => {
              const active = idx === activeBrandIndex;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => selectBrand(idx)}
                  className={`relative shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] py-1 transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[#F5C419] font-bold'
                      : 'text-white/50 hover:text-white/90'
                  }`}
                >
                  <span className="mr-1.5 opacity-70">{brand.index}</span>
                  <span>{brand.name}</span>
                  {active && (
                    <motion.span
                      layoutId="hero-dock-active-line"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#F5C419]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Minimal Inline Controls + Scroll Down */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              aria-label="Previous brand slide"
              onClick={() => stepBrand(-1)}
              className="text-white/70 hover:text-[#F5C419] transition-colors p-1 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-label={isPlaying ? 'Pause auto slider' : 'Play auto slider'}
              onClick={() => setIsPlaying((prev) => !prev)}
              className="text-[#F5C419] hover:text-white transition-colors p-1 cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
            </button>

            <button
              type="button"
              aria-label="Next brand slide"
              onClick={() => stepBrand(1)}
              className="text-white/70 hover:text-[#F5C419] transition-colors p-1 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <span className="inline-block h-3 w-[1px] bg-white/20 mx-0.5" />

            <button
              type="button"
              onClick={replayIntroFilm}
              title="Replay Official SBL Intro Film"
              aria-label="Replay Official SBL Intro Film"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 hover:text-[#F5C419] transition-colors cursor-pointer"
            >
              <Film className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Intro</span>
            </button>

            <span className="hidden sm:inline-block h-3 w-[1px] bg-white/20 mx-0.5" />

            <button
              type="button"
              onClick={onScrollToMenu}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5C419] hover:text-white transition-colors cursor-pointer"
            >
              <span>Scroll</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </motion.span>
            </button>
          </div>
        </div>
      </div>

      {/* OFFICIAL SBL BRAND FILM INTRO */}
      <AnimatePresence>
        {showIntroCurtain && (
          <SblVideoIntro
            defaultMuted={introDefaultMuted}
            onComplete={() => setShowIntroCurtain(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
