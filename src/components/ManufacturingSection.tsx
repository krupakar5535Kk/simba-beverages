import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MANUFACTURING_SECTION_COPY, type PageRoute } from '../data/simbaOriginalData';
import { MagneticButton, SplitTextReveal } from './motion/MotionPrimitives';

const HUB_NODES = [
  { label: 'Raw Processing', code: '01', x: 64, y: 74 },
  { label: 'PET Preforms', code: '02', x: 256, y: 74 },
  { label: 'Hygienic Filling', code: '03', x: 64, y: 206 },
  { label: 'Kibaha Dispatch', code: '04', x: 256, y: 206 },
];

export const ManufacturingSection: React.FC<{
  onNavigate: (page: PageRoute) => void;
}> = ({ onNavigate }) => {
  return (
    <section
      id="manufacturing"
      className="relative overflow-hidden bg-[#141517] text-[#F7F4ED] py-24 sm:py-32 px-5 sm:px-8"
    >
      {/* Ambient Technical Studio Glow */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.22, 1], opacity: [0.16, 0.3, 0.16] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-[#0F65D8]/28 blur-[130px]"
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.12, 0.24, 0.12] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-[10%] bottom-10 h-72 w-72 rounded-full bg-[#E59216]/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl grid gap-14 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5C419] mb-4">
            {MANUFACTURING_SECTION_COPY.eyebrow}
          </div>
          <SplitTextReveal
            lines={[
              { text: 'From Production to Packaging —' },
              { text: 'Under One Vision.', serifItalic: true, accent: true },
            ]}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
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

        {/* Right Pure Motion-Graphics Facility Schematic (Zero Boxed Cliché Photos) */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-[480px] aspect-[4/3] flex items-center justify-center">
            <svg
              viewBox="0 0 320 280"
              className="w-full h-full overflow-visible"
              aria-label="Kibaha integrated beverage manufacturing schematic"
            >
              {/* Subtle Blueprint Circle Rings */}
              <motion.circle
                cx="160"
                cy="140"
                r="116"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="4 6"
                animate={{ rotate: 360 }}
                style={{ transformOrigin: '160px 140px' }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              />
              <motion.circle
                cx="160"
                cy="140"
                r="76"
                fill="none"
                stroke="rgba(245,196,25,0.22)"
                strokeDasharray="18 10"
                animate={{ rotate: -360 }}
                style={{ transformOrigin: '160px 140px' }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              />

              {/* Animated Signal Flow Paths Linking the 4 Kibaha Pillars */}
              <motion.path
                d="M 64 74 C 120 74, 120 140, 160 140 C 200 140, 200 74, 256 74"
                fill="none"
                stroke="rgba(245,196,25,0.35)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
              <motion.path
                d="M 64 206 C 120 206, 120 140, 160 140 C 200 140, 200 206, 256 206"
                fill="none"
                stroke="rgba(15,101,216,0.5)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.25, ease: 'easeInOut' }}
              />

              {/* Moving Telemetry Signal Pulses Flowing Along Paths */}
              <motion.path
                d="M 64 74 C 120 74, 120 140, 160 140 C 200 140, 200 206, 256 206"
                fill="none"
                stroke="#F5C419"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="24 220"
                animate={{ strokeDashoffset: [244, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M 64 206 C 120 206, 120 140, 160 140 C 200 140, 200 74, 256 74"
                fill="none"
                stroke="#60A5FA"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="22 220"
                animate={{ strokeDashoffset: [242, 0] }}
                transition={{ duration: 3.9, repeat: Infinity, ease: 'linear', delay: 1 }}
              />

              {/* Center Kibaha Hub Core */}
              <motion.circle
                cx="160"
                cy="140"
                r="28"
                fill="#141517"
                stroke="#F5C419"
                strokeWidth="1.5"
                animate={{ scale: [1, 1.07, 1] }}
                style={{ transformOrigin: '160px 140px' }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <text
                x="160"
                y="137"
                textAnchor="middle"
                className="fill-[#F5C419] font-mono text-[8px] font-bold tracking-[0.22em]"
              >
                KIBAHA
              </text>
              <text
                x="160"
                y="149"
                textAnchor="middle"
                className="fill-white/80 font-mono text-[7px] tracking-[0.18em]"
              >
                SBL HUB
              </text>

              {/* Corner Telemetry Nodes */}
              {HUB_NODES.map((node, idx) => (
                <g key={node.code}>
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="11"
                    fill="#141517"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.2"
                  />
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="4"
                    fill="#F5C419"
                    animate={{ opacity: [1, 0.3, 1], scale: [1, 1.35, 1] }}
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      delay: idx * 0.45,
                    }}
                  />
                  <text
                    x={node.x}
                    y={node.y < 140 ? node.y - 19 : node.y + 24}
                    textAnchor="middle"
                    className="fill-white/85 font-mono text-[8px] uppercase tracking-[0.16em]"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
