import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_PAGES, SITE_INFO, type PageRoute } from '../data/simbaOriginalData';
import { LUX_EASE, MagneticButton, SimbaLogoMark } from './motion/MotionPrimitives';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (v) => {
    setScrolled(v > 48);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleGo = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: LUX_EASE }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#141517]/10 bg-[#F7F4ED]/92 py-2.5 text-[#141517] backdrop-blur-xl shadow-[0_8px_30px_rgba(20,21,23,0.08)]'
            : 'border-b border-white/15 bg-[#141517]/50 py-3.5 text-white backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => handleGo('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <SimbaLogoMark size={40} />
            <div className="whitespace-nowrap">
              <div className="font-display text-sm font-bold uppercase tracking-[0.14em]">
                {SITE_INFO.shortTitle}
              </div>
              <div
                className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                  scrolled ? 'text-[#E59216]' : 'text-[#F5C419]'
                }`}
              >
                Kibaha • Tanzania
              </div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            {NAV_PAGES.map((page) => {
              const active = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handleGo(page.id)}
                  className="relative py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-opacity cursor-pointer"
                >
                  <span className={active ? 'opacity-100' : 'opacity-80 hover:opacity-100'}>
                    {page.label}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="active-page-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E59216]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <MagneticButton
                variant={scrolled ? 'charcoal' : 'amber'}
                onClick={() => handleGo('contact')}
                className="whitespace-nowrap !px-5 !py-2.5 !text-xs uppercase tracking-[0.12em]"
              >
                Get In Touch
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border cursor-pointer ${
                scrolled
                  ? 'border-[#141517]/20 text-[#141517]'
                  : 'border-white/30 text-white'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.45, ease: LUX_EASE }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#141517] text-[#F7F4ED] p-6 sm:p-10 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <SimbaLogoMark size={40} />
                <span className="font-display text-sm font-bold uppercase tracking-[0.14em]">
                  {SITE_INFO.company}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-8 space-y-2">
              {NAV_PAGES.map((page, idx) => (
                <motion.button
                  key={page.id}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + idx * 0.04, ease: LUX_EASE }}
                  onClick={() => handleGo(page.id)}
                  className="flex w-full items-baseline justify-between border-b border-white/12 py-3.5 text-left cursor-pointer"
                >
                  <span
                    className={`font-display text-2xl sm:text-3xl font-semibold ${
                      activePage === page.id ? 'text-[#F5C419]' : 'text-white'
                    }`}
                  >
                    {page.label}
                  </span>
                  <span className="font-mono text-xs text-[#E59216]">0{idx + 1}</span>
                </motion.button>
              ))}
            </div>

            <div className="text-xs text-white/70 space-y-1">
              <div>{SITE_INFO.addressLine}</div>
              <div className="text-[#F5C419]">{SITE_INFO.email}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
