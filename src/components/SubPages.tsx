import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import {
  ABOUT_PAGE_QUOTES,
  CAREER_DEPARTMENTS,
  CAREERS_POSITIONS,
  HERO_SHOWCASE_BRANDS,
  INNOVATION_AREAS,
  MANUFACTURING_PAGE_CAPABILITIES,
  MANUFACTURING_SECTION_COPY,
  OUR_VISION,
  QUALITY_JOURNEY_STEPS,
  QUALITY_SECTION_COPY,
  SITE_INFO,
  type PageRoute,
} from '../data/simbaOriginalData';
import { AboutSection } from './AboutSection';
import { CapabilitiesAndBrands } from './CapabilitiesAndBrands';
import { ContactSection } from './ContactSection';
import { HeritageAndVision } from './HeritageAndVision';
import { ManufacturingSection } from './ManufacturingSection';
import { ProductionProcess } from './ProductionProcess';
import { QualitySection } from './QualitySection';
import {
  LUX_EASE,
  MagneticButton,
  SimbaLogoMark,
  SplitTextReveal,
} from './motion/MotionPrimitives';

const SUBPAGE_BOTTLE_MASK =
  'radial-gradient(ellipse 46% 49% at 50% 50%, #000 72%, rgba(0,0,0,0.65) 86%, rgba(0,0,0,0.14) 95%, transparent 99%)';

const SubHero: React.FC<{
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitle?: string;
  watermark?: string;
  featuredImage?: string;
  featuredAlt?: string;
  glowColor?: string;
  quickLinks?: [string, string][];
  onBack: () => void;
}> = ({
  eyebrow,
  titleLine1,
  titleLine2,
  subtitle,
  watermark = 'SIMBA BEVERAGES',
  featuredImage = HERO_SHOWCASE_BRANDS[0].image,
  featuredAlt = 'Simba Beverages Flagship Bottle',
  glowColor = 'rgba(229,146,22,0.26)',
  quickLinks,
  onBack,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgShiftX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const bottleParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-b from-[#132215] via-[#131715] to-[#141517] text-[#F7F4ED] pt-32 pb-16 sm:pt-36 sm:pb-20 px-5 sm:px-8 overflow-hidden border-b border-white/10"
    >
      {/* Ambient Volumetric Spotlight Glow */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.14, 1], opacity: [0.24, 0.42, 0.24] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: glowColor }}
        className="pointer-events-none absolute right-[8%] top-[16%] h-[360px] w-[360px] sm:h-[460px] sm:w-[460px] rounded-full blur-[130px]"
      />

      {/* Colossal Drifting Background Watermark */}
      <motion.div
        aria-hidden
        style={{ x: bgShiftX }}
        className="pointer-events-none select-none absolute bottom-10 left-0 font-condensed text-[19vw] font-extrabold uppercase leading-none text-white/[0.035] whitespace-nowrap will-change-transform"
      >
        {watermark}
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5C419] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <SimbaLogoMark size={40} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: LUX_EASE }}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#F5C419] mb-4"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5C419]" />
              <span>{eyebrow}</span>
            </motion.div>

            <SplitTextReveal
              as="h1"
              immediate
              lines={[
                { text: titleLine1 },
                { text: titleLine2, serifItalic: true, accent: true },
              ]}
              className="font-condensed text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold uppercase tracking-[-0.02em] text-white"
            />

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: LUX_EASE }}
                className="mt-6 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed"
              >
                {subtitle}
              </motion.p>
            )}

            {quickLinks && quickLinks.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: LUX_EASE }}
                className="mt-9 pt-6 border-t border-white/12 flex flex-wrap gap-x-6 gap-y-2.5"
              >
                {quickLinks.map(([id, label], idx) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() =>
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/70 hover:text-[#F5C419] transition-colors cursor-pointer"
                  >
                    <span className="text-[#F5C419]/60">0{idx + 1}</span>
                    <span>{label}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right Unclipped Feathered Studio Bottle Stage */}
          <div className="hidden lg:flex lg:col-span-4 items-center justify-center">
            <motion.div
              style={{ y: bottleParallaxY }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative h-[340px] aspect-[2/3] p-2 flex items-center justify-center overflow-hidden will-change-transform"
            >
              <div
                className="h-full w-full flex items-center justify-center overflow-hidden"
                style={{
                  WebkitMaskImage: SUBPAGE_BOTTLE_MASK,
                  maskImage: SUBPAGE_BOTTLE_MASK,
                }}
              >
                <img
                  src={featuredImage}
                  alt={featuredAlt}
                  className="h-full w-full object-contain"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const AboutPageView: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({
  onNavigate,
}) => (
  <div>
    <SubHero
      eyebrow="About Us — Simba Beverages Limited"
      titleLine1="BORN IN TANZANIA."
      titleLine2="Crafted With Purpose."
      subtitle={ABOUT_PAGE_QUOTES[0]}
      watermark="KIBAHA • HERITAGE"
      featuredImage="/images/simba/img-12.jpg"
      featuredAlt="Mizizi Spirit — Born in Tanzania"
      glowColor="rgba(63,115,69,0.34)"
      quickLinks={[
        ['about-who', 'Who We Are'],
        ['capabilities', 'Disciplines'],
        ['about-mfg', 'Manufacturing'],
        ['quality', 'Quality'],
        ['about-vision', 'Vision & Values'],
      ]}
      onBack={() => onNavigate('home')}
    />

    <div id="about-who">
      <AboutSection onNavigate={onNavigate} />
    </div>

    {/* Motion Editorial Manifesto Band (Replacing Flat Solid Block) */}
    <section className="relative bg-[#132215] text-white py-20 sm:py-24 px-5 sm:px-8 overflow-hidden border-y border-white/10">
      <motion.div
        aria-hidden
        animate={{ x: ['-6%', '6%', '-6%'] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none select-none font-condensed text-[16vw] font-extrabold uppercase leading-none text-white/[0.03] whitespace-nowrap text-center"
      >
        SIMBA BEVERAGES LIMITED • KIBAHA
      </motion.div>
      <div className="relative z-10 mx-auto max-w-4xl -mt-12 sm:-mt-20 text-center space-y-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#F5C419]">
          Our Commitment
        </span>
        <blockquote className="font-serif italic text-3xl sm:text-5xl text-[#F7F4ED] leading-[1.18]">
          “{ABOUT_PAGE_QUOTES[1]}”
        </blockquote>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/65 pt-2">
          {OUR_VISION.innovationTagline}
        </p>
      </div>
    </section>

    <CapabilitiesAndBrands onNavigate={onNavigate} showCapabilities showFilterTabs />
    <div id="about-mfg">
      <ManufacturingSection onNavigate={onNavigate} />
    </div>
    <QualitySection />
    <div id="about-vision">
      <HeritageAndVision onNavigate={onNavigate} />
    </div>
  </div>
);

export const BrandsPageView: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({
  onNavigate,
}) => (
  <div>
    <SubHero
      eyebrow="Our Brands — Simba Beverages Limited"
      titleLine1="OUR BRANDS."
      titleLine2="Our Identity."
      subtitle="Distinctive products. Different personalities. One growing portfolio crafted in Kibaha."
      watermark="THE SIMBA COLLECTION"
      featuredImage="/images/simba/img-05.jpg"
      featuredAlt="Mentos Gin — Simba Beverages"
      glowColor="rgba(25,84,166,0.34)"
      onBack={() => onNavigate('home')}
    />
    <CapabilitiesAndBrands onNavigate={onNavigate} showCapabilities={false} showFilterTabs />
  </div>
);

export const ManufacturingPageView: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({
  onNavigate,
}) => (
  <div>
    <SubHero
      eyebrow="Manufacturing — Simba Beverages Limited"
      titleLine1="MANUFACTURING CAPABILITY."
      titleLine2="Built for Consistency & Growth."
      subtitle={MANUFACTURING_SECTION_COPY.paragraphs[0]}
      watermark="KIBAHA OPERATIONS"
      featuredImage="/images/simba/img-11.jpg"
      featuredAlt="Kingston Reserve — Beverage Processing"
      glowColor="rgba(166,46,56,0.3)"
      onBack={() => onNavigate('home')}
    />

    {/* Editorial Unboxed Split Stages with Oversized Scroll Numerals & Full Unclipped Bottles */}
    <section className="bg-[#F7F4ED] text-[#141517] py-24 sm:py-32 px-5 sm:px-8 overflow-hidden">
      <div className="mx-auto max-w-7xl space-y-20">
        {MANUFACTURING_PAGE_CAPABILITIES.map((cap, idx) => (
          <motion.div
            key={cap.step}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: LUX_EASE }}
            className="grid gap-10 lg:grid-cols-12 items-center border-b border-[#141517]/12 pb-20 last:border-none last:pb-0"
          >
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="relative mx-auto max-w-[340px] aspect-[2/3] rounded-[30px] bg-gradient-to-b from-[#17191C] to-[#0D0F12] flex items-center justify-center overflow-hidden shadow-[0_24px_60px_rgba(20,21,23,0.16)] p-4">
                <span
                  aria-hidden
                  className="pointer-events-none select-none absolute top-5 font-condensed text-[6rem] font-extrabold leading-none text-white/[0.05]"
                >
                  {cap.step}
                </span>
                <div
                  className="h-full w-full flex items-center justify-center overflow-hidden"
                  style={{
                    WebkitMaskImage: SUBPAGE_BOTTLE_MASK,
                    maskImage: SUBPAGE_BOTTLE_MASK,
                  }}
                >
                  <motion.img
                    src={cap.image}
                    alt={`${cap.title} — Simba Beverages Kibaha`}
                    animate={{ scale: [0.96, 1.0, 0.96] }}
                    transition={{
                      duration: 8 + (idx % 3) * 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="h-full w-full object-contain will-change-transform"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:px-6 space-y-4">
              <div className="flex items-baseline gap-4">
                <span className="font-condensed text-6xl sm:text-7xl font-extrabold leading-none text-[#E59216]">
                  {cap.step}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5A5D63]">
                  Capability / Kibaha Hub
                </span>
              </div>
              <h2 className="font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#141517]">
                {cap.title}
              </h2>
              <p className="text-base sm:text-lg text-[#3A3D42] leading-relaxed max-w-xl">
                {cap.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    <ProductionProcess />
  </div>
);

export const QualityPageView: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({
  onNavigate,
}) => {
  const [journeyIdx, setJourneyIdx] = useState(0);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setJourneyIdx((curr) => (curr + 1) % QUALITY_JOURNEY_STEPS.length);
    }, 2200);
    return () => window.clearTimeout(t);
  }, [journeyIdx]);

  return (
    <div>
      <SubHero
        eyebrow="Quality & Innovation — Simba Beverages Limited"
        titleLine1="BETTER PROCESSES."
        titleLine2="Continuous Improvement."
        subtitle={QUALITY_SECTION_COPY.intro}
        watermark="QUALITY & CRAFT"
        featuredImage="/images/simba/img-02.jpg"
        featuredAlt="Polar Ice Vodka — SBL Quality Craftsmanship"
        glowColor="rgba(26,94,168,0.34)"
        onBack={() => onNavigate('home')}
      />

      {/* Synchronized Horizontal Moving Quality Journey Ribbon */}
      <section className="bg-[#EDE7DA] text-[#141517] py-20 sm:py-24 px-5 sm:px-8 border-b border-[#141517]/10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#E59216] mb-2">
                End-to-End Verification
              </div>
              <h2 className="font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#141517]">
                Six-Stage Quality Journey
              </h2>
            </div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#0F65D8] font-bold">
              Active Stage: {QUALITY_JOURNEY_STEPS[journeyIdx].step} / {QUALITY_JOURNEY_STEPS[journeyIdx].label}
            </div>
          </div>

          <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {QUALITY_JOURNEY_STEPS.map((q, idx) => {
              const active = idx === journeyIdx;
              return (
                <motion.button
                  key={q.step}
                  type="button"
                  onClick={() => setJourneyIdx(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06, duration: 0.5, ease: LUX_EASE }}
                  className="relative text-left pt-5 cursor-pointer group"
                >
                  <span className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-[#141517]/15" />
                  {active && (
                    <motion.span
                      layoutId="quality-journey-beam"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-[#0F65D8]"
                    />
                  )}
                  <div
                    className={`font-condensed text-4xl font-extrabold transition-colors ${
                      active ? 'text-[#0F65D8]' : 'text-[#141517]/20 group-hover:text-[#E59216]'
                    }`}
                  >
                    {q.step}
                  </div>
                  <div className="mt-1 font-condensed text-2xl font-extrabold uppercase tracking-tight text-[#141517]">
                    {q.label}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <QualitySection />

      {/* Innovation Focus Dark Studio Stage with Full Unclipped Bottle */}
      <section className="bg-[#132215] text-[#F7F4ED] py-24 sm:py-32 px-5 sm:px-8 border-t border-white/10">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-[2/3] rounded-[32px] bg-[#111412] flex items-center justify-center p-4 overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
              <div
                className="h-full w-full flex items-center justify-center overflow-hidden"
                style={{
                  WebkitMaskImage: SUBPAGE_BOTTLE_MASK,
                  maskImage: SUBPAGE_BOTTLE_MASK,
                }}
              >
                <motion.img
                  src="/images/simba/img-05.jpg"
                  alt="Mentos Gin — Product of SBL Quality Control"
                  animate={{ scale: [0.96, 1.0, 0.96] }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-full object-contain will-change-transform"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5C419] mb-3">
              Innovation Focus
            </div>
            <SplitTextReveal
              lines={[
                { text: 'ADVANCING EVERY' },
                { text: 'Bottle & Format.', serifItalic: true, accent: true },
              ]}
              className="font-condensed text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] text-white mb-10"
            />
            <div className="grid gap-10 sm:grid-cols-2">
              {INNOVATION_AREAS.map((area, idx) => (
                <motion.div
                  key={area.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06, duration: 0.55, ease: LUX_EASE }}
                  className="group relative border-t border-white/16 pt-5"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#F5C419] transition-all duration-500 group-hover:w-full"
                  />
                  <div className="font-condensed text-3xl font-extrabold text-[#F5C419]">
                    {area.index}
                  </div>
                  <h3 className="mt-1 font-condensed text-2xl font-extrabold uppercase tracking-tight text-white">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">
                    {area.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const CareersPageView: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({
  onNavigate,
}) => {
  const [selectedRole, setSelectedRole] = useState(CAREERS_POSITIONS[0].title);
  const [department, setDepartment] = useState(CAREER_DEPARTMENTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (roleTitle: string, dept: string) => {
    setSelectedRole(roleTitle);
    const match = CAREER_DEPARTMENTS.find((d) =>
      d.toLowerCase().includes(dept.toLowerCase())
    );
    if (match) setDepartment(match);
    setSubmitted(false);
    document.getElementById('cv-submit')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <SubHero
        eyebrow="Careers — Simba Beverages Limited"
        titleLine1="BUILD THE FUTURE OF"
        titleLine2="African Beverages."
        subtitle="A Company Still Writing Its Story. Join operations, quality, sales, and engineering teams in Kibaha."
        watermark="JOIN SIMBA • KIBAHA"
        featuredImage="/images/simba/img-10.jpg"
        featuredAlt="Leo Waragi — Simba Beverages Careers"
        glowColor="rgba(196,115,28,0.34)"
        onBack={() => onNavigate('home')}
      />

      <section className="bg-[#F7F4ED] text-[#141517] py-24 sm:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl grid gap-14 lg:grid-cols-12 items-start">
          {/* Open Positions Ledger */}
          <div className="lg:col-span-6">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#E59216] mb-3">
              Open Opportunities
            </div>
            <SplitTextReveal
              lines={[
                { text: 'CURRENT' },
                { text: 'Opportunities.', serifItalic: true, accent: true },
              ]}
              className="font-condensed text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#141517] mb-10"
            />

            <div className="divide-y divide-[#141517]/14 border-y border-[#141517]/14">
              {CAREERS_POSITIONS.map((pos, idx) => {
                const active = selectedRole === pos.title;
                return (
                  <motion.div
                    key={pos.id}
                    onClick={() => handleApply(pos.title, pos.department)}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05, duration: 0.5, ease: LUX_EASE }}
                    className="relative py-7 px-3 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer group"
                  >
                    {active && (
                      <motion.span
                        layoutId="career-role-active-bar"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="pointer-events-none absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#E59216]"
                      />
                    )}
                    <div className="pl-2">
                      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0F65D8] font-bold">
                        0{idx + 1} · {pos.department} • {pos.type} • {pos.location}
                      </div>
                      <h3 className="mt-1.5 font-condensed text-3xl font-extrabold uppercase tracking-tight text-[#141517] group-hover:text-[#0F65D8] transition-colors">
                        {pos.title}
                      </h3>
                    </div>
                    <MagneticButton
                      variant={active ? 'amber' : 'outline-dark'}
                      onClick={() => handleApply(pos.title, pos.department)}
                      className="!px-5 !py-2.5 !text-xs shrink-0"
                    >
                      Apply
                      <ArrowRight className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Unboxed Architectural Application Atelier */}
          <div id="cv-submit" className="lg:col-span-6 lg:pl-8">
            <div className="border-t-2 border-[#141517] pt-8">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="font-condensed text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#141517]">
                  Submit Your Interest
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E59216] font-bold">
                  Direct HR Desk
                </span>
              </div>
              <p className="text-sm text-[#5A5D63] mb-8">
                Applying for:{' '}
                <span className="font-semibold text-[#0F65D8]">{selectedRole}</span>
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="career-sent"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="py-10 text-center"
                  >
                    <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0F65D8] text-white">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h4 className="mt-4 font-condensed text-3xl font-extrabold uppercase text-[#141517]">
                      Application Prepared
                    </h4>
                    <p className="mt-2 text-sm text-[#5A5D63]">
                      Attach your CV and send directly to {SITE_INFO.email}.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
                          `Career Application: ${selectedRole} (${department})`
                        )}&body=${encodeURIComponent(
                          `Name: ${name}\nEmail: ${email}\nRole: ${selectedRole}\nDepartment: ${department}\n\n${notes}`
                        )}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0F65D8] px-6 py-3 text-sm font-semibold text-white"
                      >
                        <Mail className="h-4 w-4" />
                        Send CV via Email
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="rounded-full border border-[#141517]/25 px-5 py-2.5 text-xs font-semibold cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="career-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5D63] mb-2.5">
                        Department
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {CAREER_DEPARTMENTS.map((d) => {
                          const active = department === d;
                          return (
                            <button
                              key={d}
                              type="button"
                              onClick={() => setDepartment(d)}
                              className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'text-white'
                                  : 'bg-[#EDE7DA] text-[#3A3D42] hover:bg-[#141517]/10'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="career-dept-pill"
                                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                  className="absolute inset-0 rounded-full bg-[#0F65D8]"
                                />
                              )}
                              <span className="relative z-10">{d}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="c-name"
                          className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5D63] mb-1"
                        >
                          Full Name *
                        </label>
                        <input
                          id="c-name"
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full Name"
                          className="w-full border-b border-[#141517]/20 bg-transparent py-3 text-sm text-[#141517] placeholder:text-[#141517]/40 focus:border-[#0F65D8] focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="c-email"
                          className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5D63] mb-1"
                        >
                          Email Address *
                        </label>
                        <input
                          id="c-email"
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email Address"
                          className="w-full border-b border-[#141517]/20 bg-transparent py-3 text-sm text-[#141517] placeholder:text-[#141517]/40 focus:border-[#0F65D8] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="c-notes"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5D63] mb-1"
                      >
                        Experience Summary *
                      </label>
                      <textarea
                        id="c-notes"
                        required
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Briefly share your background and role interest..."
                        className="w-full border-b border-[#141517]/20 bg-transparent py-3 text-sm text-[#141517] placeholder:text-[#141517]/40 focus:border-[#0F65D8] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-end">
                      <MagneticButton type="submit" variant="cobalt">
                        Prepare Application
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const ContactPageView: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({
  onNavigate,
}) => (
  <div>
    <SubHero
      eyebrow="Contact — Simba Beverages Limited"
      titleLine1="GET IN TOUCH WITH"
      titleLine2="Simba Beverages."
      subtitle={SITE_INFO.addressLine}
      watermark="CONTACT • KIBAHA"
      featuredImage="/images/simba/img-01.jpg"
      featuredAlt="Simba Beverages Flagship Collection"
      glowColor="rgba(229,146,22,0.28)"
      onBack={() => onNavigate('home')}
    />
    <ContactSection />
  </div>
);
