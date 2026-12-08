import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { SITE_INFO } from '../../data/simbaOriginalData';

export const LUX_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Official SBL Logo Badge — uses the user's exact uploaded SBL bottle-cap emblem
 * (/images/sbl-official-logo.webp) inside a crisp circular medallion preserving
 * original proportions, design, and colors without any white square artifact.
 */
export const SimbaLogoMark: React.FC<{
  size?: number;
  className?: string;
  ring?: boolean;
}> = ({ size = 42, className = '', ring = true }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.06, rotate: 4 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className={`relative inline-flex items-center justify-center shrink-0 rounded-full bg-white overflow-hidden ${
        ring ? 'ring-2 ring-[#F5C419]/75 shadow-[0_6px_22px_rgba(0,0,0,0.22)]' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={SITE_INFO.logoSrc}
        alt="Simba Beverages Limited Official Logo"
        className="h-full w-full object-contain scale-[1.06]"
      />
    </motion.div>
  );
};

export interface SplitLine {
  text: string;
  serifItalic?: boolean;
  accent?: boolean;
}

/**
 * Word-by-word masked split-text reveal.
 * Observes outer heading element so triggers always fire reliably.
 */
export const SplitTextReveal: React.FC<{
  lines: SplitLine[];
  as?: 'h1' | 'h2' | 'h3';
  immediate?: boolean;
  delay?: number;
  className?: string;
}> = ({ lines, as = 'h2', immediate = false, delay = 0, className = '' }) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true });
  const visible = immediate || inView;
  const Tag = as;

  let wordIdx = 0;

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, lIndex) => {
        const words = line.text.split(' ');
        return (
          <span key={lIndex} className="flex flex-wrap gap-x-[0.26em] leading-[1.06]">
            {words.map((word, wIndex) => {
              const idx = wordIdx++;
              return (
                <span
                  key={`${lIndex}-${wIndex}`}
                  className="inline-block overflow-hidden pb-[0.06em] pr-[0.05em]"
                >
                  <motion.span
                    className={`inline-block will-change-transform ${
                      line.serifItalic ? 'font-serif italic font-normal tracking-normal pr-1' : ''
                    } ${line.accent ? 'text-[#E59216]' : ''}`}
                    initial={{ y: '105%', opacity: 0 }}
                    animate={visible ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: delay + idx * 0.042,
                      ease: LUX_EASE,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
};

/**
 * Clip-path reveal image container with scroll-driven parallax and hover zoom.
 */
export const ClipRevealImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallaxOffset?: number;
  priority?: boolean;
  kenBurns?: boolean;
}> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  parallaxOffset = 22,
  priority = false,
  kenBurns = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset]);

  return (
    <div ref={containerRef} className={`group relative overflow-hidden ${className}`}>
      <motion.div
        className="h-full w-full"
        initial={{ clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.35 }}
        animate={
          priority || inView
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            : { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.35 }
        }
        transition={{ duration: 0.9, ease: LUX_EASE }}
      >
        <motion.div style={{ y }} className="h-full w-full will-change-transform">
          <motion.img
            src={src}
            alt={alt}
            loading="eager"
            animate={
              kenBurns
                ? { scale: [1.04, 1.11, 1.04], x: [-6, 6, -6] }
                : { scale: 1.06 }
            }
            transition={
              kenBurns
                ? { duration: 15, repeat: Infinity, ease: 'easeInOut' }
                : undefined
            }
            className={`h-full w-full object-cover will-change-transform transition-transform duration-700 group-hover:scale-[1.04] ${imgClassName}`}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

/**
 * Mouse-responsive 3D perspective container.
 */
export const TiltFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}> = ({ children, className = '', maxTilt = 6 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 26,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 26,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Refined magnetic button interaction.
 */
export const MagneticButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'cobalt' | 'amber' | 'charcoal' | 'ivory' | 'crimson' | 'outline-dark' | 'outline-light';
  type?: 'button' | 'submit';
  className?: string;
}> = ({
  children,
  onClick,
  variant = 'charcoal',
  type = 'button',
  className = '',
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 24 });
  const sy = useSpring(y, { stiffness: 320, damping: 24 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.18);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.22);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const palette = {
    cobalt: 'bg-[#0F65D8] text-white border border-[#0F65D8] hover:bg-[#0D56B8]',
    amber: 'bg-[#F5C419] text-[#141517] border border-[#F5C419] hover:bg-[#E59216] hover:text-white',
    charcoal: 'bg-[#141517] text-[#F7F4ED] border border-[#141517] hover:bg-[#27292D]',
    ivory: 'bg-[#F7F4ED] text-[#141517] border border-[#F7F4ED] hover:bg-[#EDE7DA]',
    crimson: 'bg-[#C83228] text-white border border-[#C83228] hover:bg-[#A6251D]',
    'outline-dark':
      'bg-transparent text-[#141517] border border-[#141517]/25 hover:border-[#141517] hover:bg-[#141517]/[0.05]',
    'outline-light':
      'bg-transparent text-white border border-white/35 hover:border-[#F5C419] hover:text-[#F5C419]',
  }[variant];

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors cursor-pointer ${palette} ${className}`}
    >
      {children}
    </motion.button>
  );
};

/**
 * Scroll-velocity reactive continuous ticker.
 */
export const VelocityTicker: React.FC<{ items: string[]; reverse?: boolean }> = ({
  items,
  reverse = false,
}) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { stiffness: 360, damping: 48 });
  const factor = useTransform(smoothVelocity, [0, 1200], [0, 3.8], { clamp: false });
  const dirRef = useRef(reverse ? 1 : -1);

  useAnimationFrame((_, delta) => {
    const baseSpeed = reverse ? 2.1 : -2.5;
    let moveBy = dirRef.current * Math.abs(baseSpeed) * (delta / 1000);
    const vf = factor.get();
    if (vf < 0) dirRef.current = reverse ? -1 : 1;
    else if (vf > 0) dirRef.current = reverse ? 1 : -1;

    moveBy += dirRef.current * Math.abs(baseSpeed) * Math.min(Math.abs(vf), 3.5) * (delta / 1000);
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden whitespace-nowrap select-none">
      <motion.div style={{ x }} className="inline-flex items-center gap-8 will-change-transform">
        {repeated.map((label, i) => (
          <span key={i} className="inline-flex items-center gap-8">
            <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.22em]">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F65D8]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/**
 * Animated viewport statistic counter.
 */
export const StatFigure: React.FC<{
  numeric?: number;
  suffix?: string;
  text?: string;
  label: string;
  light?: boolean;
}> = ({ numeric, suffix = '', text, label, light = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView || numeric === undefined) return;
    const ctrl = animate(0, numeric, {
      duration: 1.25,
      ease: LUX_EASE,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => ctrl.stop();
  }, [inView, numeric]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.6, ease: LUX_EASE }}
      className={`relative border-t pt-5 overflow-hidden ${light ? 'border-white/18' : 'border-[#141517]/14'}`}
    >
      <motion.span
        aria-hidden
        animate={{ x: ['-100%', '220%'] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.4 }}
        className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-16 bg-gradient-to-r from-transparent via-[#F5C419] to-transparent"
      />
      <div
        className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-[#141517]'
        }`}
      >
        {numeric !== undefined ? (
          <>
            {val}
            <span className="font-serif italic font-normal text-[#E59216]">{suffix}</span>
          </>
        ) : (
          <span className="text-[#E59216]">{text}</span>
        )}
      </div>
      <div
        className={`mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] ${
          light ? 'text-white/70' : 'text-[#5A5D63]'
        }`}
      >
        {label}
      </div>
    </motion.div>
  );
};

/**
 * Top hairline reading indicator.
 */
export const ScrollReadingBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#0F65D8] via-[#F5C419] to-[#E59216]"
    />
  );
};
