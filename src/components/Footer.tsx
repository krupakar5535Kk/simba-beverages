import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, X } from 'lucide-react';
import { SITE_INFO, type PageRoute } from '../data/simbaOriginalData';
import { SimbaLogoMark } from './motion/MotionPrimitives';

export const Footer: React.FC<{
  onNavigate: (page: PageRoute) => void;
}> = ({ onNavigate }) => {
  const [legalDoc, setLegalDoc] = useState<string | null>(null);

  return (
    <footer className="bg-[#141517] text-[#F7F4ED] pt-20 pb-10 px-5 sm:px-8 border-t border-white/10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-white/12">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <SimbaLogoMark size={48} />
              <div>
                <div className="font-display text-lg font-bold tracking-wide">
                  {SITE_INFO.company}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5C419]">
                  Kibaha • Tanzania
                </div>
              </div>
            </div>
            <p className="max-w-md text-sm text-white/70 leading-relaxed">
              {SITE_INFO.footerBlurb}
            </p>
            <div className="font-serif italic text-xl text-[#F5C419]">
              {SITE_INFO.footerTagline}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5C419] mb-4">
              Company
            </div>
            <ul className="space-y-2.5 text-sm text-white/70">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About Us'],
                  ['brands', 'Our Brands'],
                  ['manufacturing', 'Manufacturing'],
                  ['quality', 'Quality & Innovation'],
                ] as [PageRoute, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5C419] mb-4">
              Connect
            </div>
            <ul className="space-y-2.5 text-sm text-white/70">
              {(
                [
                  ['contact', 'Contact Us'],
                  ['careers', 'Careers'],
                  ['contact', 'Sales Enquiries'],
                ] as [PageRoute, string][]
              ).map(([id, label], i) => (
                <li key={`${id}-${i}`}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm text-white/70">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5C419] mb-4">
              Location
            </div>
            <p>{SITE_INFO.addressLine}</p>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="block text-white hover:text-[#F5C419] transition-colors"
            >
              {SITE_INFO.email}
            </a>
            <p className="text-xs text-white/55">{SITE_INFO.hours}</p>
          </div>
        </div>

        <div className="py-10 border-b border-white/10 flex items-center justify-between gap-4 overflow-hidden">
          <motion.div
            animate={{ x: [0, -18, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white/15 select-none"
          >
            SIMBA BEVERAGES LIMITED
          </motion.div>
          <button
            type="button"
            aria-label="Scroll to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#F5C419] hover:text-[#F5C419] transition-colors cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <div>&copy; 2026 {SITE_INFO.company} . All rights reserved.</div>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setLegalDoc(label)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalDoc(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#141517] p-6 text-white"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-display text-lg font-bold">{legalDoc}</h4>
                <button
                  type="button"
                  aria-label="Close legal dialog"
                  onClick={() => setLegalDoc(null)}
                  className="rounded-full p-1 text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">
                {SITE_INFO.company} ({SITE_INFO.addressLine}) handles enquiries submitted through{' '}
                <span className="text-[#F5C419]">{SITE_INFO.email}</span> strictly for official
                corporate, supplier, sales, and recruitment correspondence.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
