import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import {
  ABOUT_PAGE_QUOTES,
  CAREER_DEPARTMENTS,
  CAREERS_POSITIONS,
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
  ClipRevealImage,
  LUX_EASE,
  MagneticButton,
  SimbaLogoMark,
  SplitTextReveal,
} from './motion/MotionPrimitives';

const SubHero: React.FC<{
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitle?: string;
  onBack: () => void;
}> = ({ eyebrow, titleLine1, titleLine2, subtitle, onBack }) => (
  <section className="bg-[#141517] text-[#F7F4ED] pt-36 pb-20 px-5 sm:px-8 border-b border-white/12">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-[#F5C419] hover:border-[#F5C419] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </button>

        <SimbaLogoMark size={44} />
      </div>

      <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C419] mb-4">
        {eyebrow}
      </div>

      <SplitTextReveal
        as="h1"
        immediate
        lines={[
          { text: titleLine1 },
          { text: titleLine2, serifItalic: true, accent: true },
        ]}
        className="font-display text-4xl sm:text-6xl font-bold tracking-tight max-w-4xl"
      />

      {subtitle && (
        <p className="mt-5 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  </section>
);

export const AboutPageView: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({
  onNavigate,
}) => {
  const scrollAnchor = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <SubHero
        eyebrow="About Us — Simba Beverages Limited"
        titleLine1="Born in Tanzania."
        titleLine2="Crafted With Purpose."
        subtitle={ABOUT_PAGE_QUOTES[0]}
        onBack={() => onNavigate('home')}
      />

      <div className="sticky top-[62px] z-30 border-b border-[#141517]/12 bg-[#EDE7DA]/95 backdrop-blur-md px-5 sm:px-8 py-3">
        <div className="mx-auto max-w-7xl flex flex-wrap gap-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141517]">
          {[
            ['about-who', 'Who We Are'],
            ['brands', 'Our Brands'],
            ['about-mfg', 'Manufacturing'],
            ['quality', 'Quality'],
            ['about-vision', 'Vision & Mission'],
            ['about-values', 'Values'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollAnchor(id)}
              className="hover:text-[#0F65D8] transition-colors cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div id="about-who">
        <AboutSection onNavigate={onNavigate} />
      </div>

      <section className="bg-[#0F65D8] text-white py-16 px-5 sm:px-8 text-center">
        <div className="mx-auto max-w-4xl space-y-4">
          <p className="font-serif italic text-2xl sm:text-3xl text-[#F5C419]">
            &ldquo;{ABOUT_PAGE_QUOTES[1]}&rdquo;
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/85">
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
        <div id="about-values">
          <HeritageAndVision onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
};

export const BrandsPageView: React.FC<{ onNavigate: (p: PageRoute) => void }> = ({
  onNavigate,
}) => (
  <div>
    <SubHero
      eyebrow="Our Brands — Simba Beverages Limited"
      titleLine1="Our Brands."
      titleLine2="Our Identity."
      subtitle="Distinctive products. Different personalities. One growing portfolio."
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
      titleLine1="Manufacturing Capability."
      titleLine2="Designed for Consistency. Built for Growth."
      subtitle={MANUFACTURING_SECTION_COPY.paragraphs[0]}
      onBack={() => onNavigate('home')}
    />

    <section className="bg-[#F7F4ED] text-[#141517] py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-16">
        {MANUFACTURING_PAGE_CAPABILITIES.map((cap, idx) => (
          <motion.div
            key={cap.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: LUX_EASE }}
            className="grid gap-10 lg:grid-cols-12 items-center border-b border-[#141517]/12 pb-16 last:border-none"
          >
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <ClipRevealImage
                src={cap.image}
                alt="Facility"
                className="aspect-[4/3] rounded-2xl bg-[#141517]"
                imgClassName="object-[50%_20%]"
              />
            </div>
            <div className="lg:col-span-6">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-2">
                Capability {cap.step}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141517]">
                {cap.title}
              </h2>
              <p className="mt-4 text-base text-[#3A3D42] leading-relaxed">{cap.description}</p>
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
}) => (
  <div>
    <SubHero
      eyebrow="Quality & Innovation — Simba Beverages Limited"
      titleLine1="Better Processes. Better Products."
      titleLine2="Continuous Improvement."
      subtitle={QUALITY_SECTION_COPY.intro}
      onBack={() => onNavigate('home')}
    />

    <section className="bg-[#EDE7DA] text-[#141517] py-20 px-5 sm:px-8 border-b border-[#141517]/10">
      <div className="mx-auto max-w-7xl">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-6">
          Quality Journey
        </div>
        <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {QUALITY_JOURNEY_STEPS.map((q, idx) => (
            <motion.div
              key={q.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.5, ease: LUX_EASE }}
              className="border-t border-[#141517]/15 pt-4"
            >
              <div className="font-mono text-xs text-[#0F65D8] font-bold">{q.step}</div>
              <div className="mt-1 font-display text-xl font-bold text-[#141517]">{q.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <QualitySection />

    <section className="bg-[#141517] text-[#F7F4ED] py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-5">
          <ClipRevealImage
            src="/images/simba/img-05.jpg"
            alt="Mentos Gin — Product of SBL Quality Control"
            className="aspect-[4/5] rounded-2xl bg-[#141517]"
            imgClassName="object-[50%_15%]"
          />
        </div>
        <div className="lg:col-span-7">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C419] mb-3">
            Innovation Focus
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">
            {OUR_VISION.innovationTagline}
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {INNOVATION_AREAS.map((area) => (
              <div key={area.index} className="border-t border-white/16 pt-5">
                <div className="font-mono text-xs text-[#F5C419]">{area.index}</div>
                <h3 className="mt-2 font-display text-xl font-bold">{area.title}</h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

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
        titleLine1="Build the Future of"
        titleLine2="African Beverages."
        subtitle="A Company Still Writing Its Story."
        onBack={() => onNavigate('home')}
      />

      <section className="bg-[#F7F4ED] text-[#141517] py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-3">
              Open Positions
            </div>
            <h2 className="font-display text-3xl font-bold text-[#141517] mb-8">
              Current Opportunities
            </h2>

            <div className="divide-y divide-[#141517]/12 border-y border-[#141517]/12">
              {CAREERS_POSITIONS.map((pos) => (
                <div
                  key={pos.id}
                  className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F65D8] font-bold">
                      {pos.department} • {pos.type} • {pos.location}
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#141517]">
                      {pos.title}
                    </h3>
                  </div>
                  <MagneticButton
                    variant="charcoal"
                    onClick={() => handleApply(pos.title, pos.department)}
                    className="!px-5 !py-2.5 !text-xs shrink-0"
                  >
                    Apply
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>
              ))}
            </div>
          </div>

          <div id="cv-submit" className="lg:col-span-6">
            <div className="rounded-3xl border border-[#141517]/12 bg-[#EDE7DA] p-6 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-[#141517] mb-2">
                Submit Your Interest
              </h3>
              <p className="text-sm text-[#5A5D63] mb-6">
                Applying for: <span className="font-semibold text-[#0F65D8]">{selectedRole}</span>
              </p>

              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0F65D8] text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 font-display text-xl font-bold text-[#141517]">
                    Application Prepared
                  </h4>
                  <p className="mt-2 text-sm text-[#5A5D63]">
                    Attach your CV and send directly to {SITE_INFO.email}.
                  </p>
                  <div className="mt-6 flex justify-center gap-3">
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
                      className="rounded-full border border-[#141517]/25 px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label htmlFor="c-dept" className="block text-xs font-semibold text-[#3A3D42] mb-1.5">
                      Department
                    </label>
                    <select
                      id="c-dept"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full rounded-xl border border-[#141517]/15 bg-white px-4 py-3 text-sm text-[#141517]"
                    >
                      {CAREER_DEPARTMENTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-[#3A3D42] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-[#141517]/15 bg-white px-4 py-3 text-sm text-[#141517]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-[#3A3D42] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-[#141517]/15 bg-white px-4 py-3 text-sm text-[#141517]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-notes" className="block text-xs font-semibold text-[#3A3D42] mb-1.5">
                      Experience Summary *
                    </label>
                    <textarea
                      id="c-notes"
                      required
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Briefly share your background and role interest..."
                      className="w-full rounded-xl border border-[#141517]/15 bg-white px-4 py-3 text-sm text-[#141517]"
                    />
                  </div>
                  <div className="pt-2 flex justify-end">
                    <MagneticButton type="submit" variant="cobalt">
                      Prepare Application
                    </MagneticButton>
                  </div>
                </form>
              )}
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
      titleLine1="Get In Touch With"
      titleLine2="Simba Beverages."
      subtitle={SITE_INFO.addressLine}
      onBack={() => onNavigate('home')}
    />
    <ContactSection />
  </div>
);
