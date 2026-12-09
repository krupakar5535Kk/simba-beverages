import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { SITE_INFO } from '../data/simbaOriginalData';
import { LUX_EASE, SimbaLogoMark } from './motion/MotionPrimitives';

const INTRO_VIDEO_SRC = '/videos/sbl-intro.mp4';
const FALLBACK_DURATION_SEC = 14.93;

interface SblVideoIntroProps {
  onComplete: () => void;
  defaultMuted?: boolean;
}

const formatClock = (seconds: number): string => {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const SblVideoIntro: React.FC<SblVideoIntroProps> = ({
  onComplete,
  defaultMuted = false,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);
  const cleanupAutoUnmuteRef = useRef<(() => void) | null>(null);
  const [isMuted, setIsMuted] = useState(defaultMuted);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(FALLBACK_DURATION_SEC);
  const [videoReady, setVideoReady] = useState(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  // Prevent background scrolling while the intro film is in theater view
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Attempt unmuted playback immediately; if browser autoplay policy requires gesture, unmute on first tap anywhere
  useEffect(() => {
    const vid = videoRef.current;

    if (vid) {
      vid.muted = defaultMuted;
      vid.volume = 1;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          vid.muted = true;
          setIsMuted(true);
          vid.play().catch(() => {});

          const unmuteOnGesture = (ev: Event) => {
            if (
              ev.target instanceof Element &&
              ev.target.closest('[data-audio-toggle="true"]')
            ) {
              return;
            }
            if (!videoRef.current) return;
            videoRef.current.muted = false;
            videoRef.current.volume = 1;
            setIsMuted(false);
            cleanupAutoUnmuteRef.current?.();
          };

          window.addEventListener('pointerdown', unmuteOnGesture);
          window.addEventListener('keydown', unmuteOnGesture);
          cleanupAutoUnmuteRef.current = () => {
            window.removeEventListener('pointerdown', unmuteOnGesture);
            window.removeEventListener('keydown', unmuteOnGesture);
            cleanupAutoUnmuteRef.current = null;
          };
        });
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishIntro();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      cleanupAutoUnmuteRef.current?.();
    };
  }, [defaultMuted]);

  // Safety timeout in case a constrained browser pauses media indefinitely
  useEffect(() => {
    const safety = window.setTimeout(finishIntro, 18500);
    return () => window.clearTimeout(safety);
  }, []);

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    cleanupAutoUnmuteRef.current?.();
    const vid = videoRef.current;
    const nextMuted = !isMuted;
    if (vid) {
      vid.muted = nextMuted;
      vid.volume = 1;
      if (!nextMuted && vid.paused) {
        vid.play().catch(() => {});
      }
    }
    setIsMuted(nextMuted);
  };

  return (
    <motion.div
      key="sbl-video-intro-curtain"
      role="dialog"
      aria-label="Simba Beverages Limited Official Brand Intro Video"
      initial={{ opacity: 1, y: '0%' }}
      exit={{ y: '-100%', opacity: 0.92 }}
      transition={{ duration: 0.85, ease: LUX_EASE }}
      className="fixed inset-0 z-[80] flex flex-col justify-between overflow-hidden bg-[#070605] text-white select-none"
    >
      {/* Subtle Ambient Volumetric Backlight Blending With Video Mood */}
      <motion.div
        aria-hidden
        animate={{ opacity: [0.32, 0.55, 0.32], scale: [0.96, 1.06, 0.96] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,146,22,0.22)_0%,transparent_72%)] blur-3xl"
      />

      {/* Minimal Top Cinema Eyebrow (No Boxes) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: LUX_EASE }}
        className="relative z-20 mx-auto max-w-7xl w-full flex items-center justify-between px-5 sm:px-10 pt-5 sm:pt-7"
      >
        <div className="flex items-center gap-3">
          <SimbaLogoMark size={30} />
          <div className="leading-tight">
            <div className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-white/90">
              {SITE_INFO.company}
            </div>
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-[#F5C419]">
              <motion.span
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-[#F5C419]"
              />
              <span>Official Brand Film • Kibaha, Tanzania</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={finishIntro}
          className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/65 hover:text-[#F5C419] transition-colors cursor-pointer"
        >
          Enter Website ↗
        </button>
      </motion.div>

      {/* Center Borderless Edge-Feathered Widescreen Video Stage */}
      <div
        data-audio-toggle="true"
        onClick={toggleAudio}
        title={isMuted ? 'Click to enable sound' : 'Click to mute sound'}
        className="relative z-10 flex-1 flex items-center justify-center px-2 sm:px-8 py-2 cursor-pointer"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: videoReady ? 1 : 0.85, scale: 1 }}
          transition={{ duration: 0.7, ease: LUX_EASE }}
          className="relative w-full max-w-[1360px] aspect-video max-h-[78vh] flex items-center justify-center overflow-hidden"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 94% 92% at 50% 50%, #000 76%, rgba(0,0,0,0.82) 90%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 94% 92% at 50% 50%, #000 76%, rgba(0,0,0,0.82) 90%, transparent 100%)',
          }}
        >
          <video
            ref={videoRef}
            src={INTRO_VIDEO_SRC}
            autoPlay
            muted={isMuted}
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration;
              if (Number.isFinite(d) && d > 0) setDuration(d);
            }}
            onCanPlay={() => setVideoReady(true)}
            onTimeUpdate={(e) => {
              const vid = e.currentTarget;
              const d =
                Number.isFinite(vid.duration) && vid.duration > 0
                  ? vid.duration
                  : duration;
              setCurrentTime(vid.currentTime);
              setProgress(Math.min(100, (vid.currentTime / d) * 100));
            }}
            onEnded={finishIntro}
            onError={finishIntro}
            className="h-full w-full object-contain bg-transparent"
          />
        </motion.div>
      </div>

      {/* Bottom Hairline Film Transport Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.12, ease: LUX_EASE }}
        className="relative z-20 mx-auto max-w-7xl w-full px-5 sm:px-10 pb-6 sm:pb-8"
      >
        {/* Continuous Hairline Film Scrubber */}
        <div className="h-[2px] w-full bg-white/14 overflow-hidden mb-3.5">
          <div
            className="h-full bg-gradient-to-r from-[#E59216] via-[#F5C419] to-white transition-[width] duration-150 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          {/* Audio Toggle + Live Visualizer Bars */}
          <button
            type="button"
            data-audio-toggle="true"
            onClick={toggleAudio}
            className="inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/80 hover:text-[#F5C419] transition-colors cursor-pointer"
          >
            <span className="flex items-end gap-[2px] h-3.5" aria-hidden>
              {[0, 1, 2].map((bar) => (
                <motion.span
                  key={bar}
                  animate={
                    !isMuted
                      ? { height: ['30%', '100%', '45%', '90%', '30%'] }
                      : { height: '28%' }
                  }
                  transition={{
                    duration: 0.8 + bar * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`w-[2px] rounded-full ${
                    !isMuted ? 'bg-[#F5C419]' : 'bg-white/40'
                  }`}
                />
              ))}
            </span>
            {isMuted ? (
              <>
                <VolumeX className="h-3.5 w-3.5 text-white/60" />
                <span>Enable Sound</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#F5C419]" />
                <span className="text-[#F5C419]">Sound On</span>
              </>
            )}
          </button>

          {/* Timecode + Skip CTA */}
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-white/50 tabular-nums">
              {formatClock(currentTime)} / {formatClock(duration)}
            </span>

            <button
              type="button"
              onClick={finishIntro}
              className="group inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#F5C419] hover:text-white transition-colors cursor-pointer"
            >
              <span>Skip Intro</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
