import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { ENQUIRY_TYPES, SITE_INFO, type EnquiryType } from '../data/simbaOriginalData';
import { MagneticButton, SplitTextReveal } from './motion/MotionPrimitives';

export const ContactSection: React.FC<{
  initialEnquiryType?: EnquiryType;
  initialMessage?: string;
}> = ({ initialEnquiryType, initialMessage }) => {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(
    initialEnquiryType ?? 'General Enquiry'
  );
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(initialMessage ?? '');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialEnquiryType) setEnquiryType(initialEnquiryType);
    if (initialMessage) setMessage(initialMessage);
  }, [initialEnquiryType, initialMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-[#EDE7DA] text-[#141517] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#141517]/10"
    >
      <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E59216] mb-3">
            Get In Touch
          </div>
          <SplitTextReveal
            lines={[
              { text: "LET'S BUILD" },
              { text: 'Something Great.', serifItalic: true, accent: true },
            ]}
            className="font-condensed text-5xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] text-[#141517]"
          />
          <p className="mt-5 text-base text-[#3A3D42] leading-relaxed">
            Whether you are a distributor, supplier, investor, potential partner, or simply want to
            learn more about Simba Beverages — we would love to hear from you.
          </p>

          <div className="mt-10 divide-y divide-[#141517]/12 border-y border-[#141517]/12">
            <div className="py-4 flex items-start gap-4">
              <MapPin className="h-5 w-5 shrink-0 text-[#0F65D8] mt-0.5" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E59216]">
                  Location
                </div>
                <div className="mt-0.5 font-semibold text-[#141517]">{SITE_INFO.addressTitle}</div>
                <div className="text-sm text-[#5A5D63]">{SITE_INFO.addressShort}</div>
              </div>
            </div>

            <div className="py-4 flex items-start gap-4">
              <Mail className="h-5 w-5 shrink-0 text-[#0F65D8] mt-0.5" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E59216]">
                  Email
                </div>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="mt-0.5 block font-semibold text-[#141517] hover:text-[#0F65D8] transition-colors"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>

            <div className="py-4 flex items-start gap-4">
              <Phone className="h-5 w-5 shrink-0 text-[#0F65D8] mt-0.5" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E59216]">
                  Phone
                </div>
                <div className="mt-0.5 font-semibold text-[#141517]">{SITE_INFO.phone}</div>
              </div>
            </div>

            <div className="py-4 flex items-start gap-4">
              <Clock className="h-5 w-5 shrink-0 text-[#0F65D8] mt-0.5" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E59216]">
                  Working Hours
                </div>
                <div className="mt-0.5 font-semibold text-[#141517]">{SITE_INFO.hours}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 relative">
          <motion.div
            aria-hidden
            animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.34, 0.18] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none -right-6 -top-6 absolute h-52 w-52 rounded-full bg-[#F5C419]/25 blur-[90px]"
          />
          <div className="relative z-10 lg:pl-8">
            <div className="flex items-center justify-between gap-3 mb-8 pb-4 border-b border-[#141517]/14">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141517]">
                Send Us a Message
              </h3>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#141517]/75">
                <motion.span
                  animate={{ opacity: [1, 0.25, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="h-1.5 w-1.5 rounded-full bg-[#0F65D8]"
                />
                Kibaha HQ
              </span>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0F65D8] text-white">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h4 className="mt-4 font-display text-2xl font-bold text-[#141517]">
                    Message Prepared — {enquiryType}
                  </h4>
                  <p className="mt-2 max-w-md mx-auto text-sm text-[#5A5D63]">
                    Thank you{fullName ? `, ${fullName}` : ''}. Click below to dispatch directly via
                    your mail app to {SITE_INFO.email}.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
                        `[${enquiryType}] ${company || fullName || 'Enquiry'}`
                      )}&body=${encodeURIComponent(
                        `Full Name: ${fullName}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0F65D8] px-6 py-3 text-sm font-semibold text-white"
                    >
                      <Mail className="h-4 w-4" />
                      Open Mail Client
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-[#141517]/25 px-5 py-3 text-sm font-semibold text-[#141517] cursor-pointer"
                    >
                      Edit Form
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div>
                    <span className="block text-xs font-semibold text-[#5A5D63] mb-2.5">
                      Enquiry Type
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ENQUIRY_TYPES.map((type) => {
                        const active = enquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setEnquiryType(type)}
                            className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'text-white'
                                : 'border border-[#141517]/15 bg-[#EDE7DA]/60 text-[#3A3D42] hover:border-[#0F65D8]'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="enquiry-pill"
                                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                className="absolute inset-0 rounded-full bg-[#0F65D8]"
                              />
                            )}
                            <span className="relative z-10">{type}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="f-name" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5D63] mb-1">
                        Full Name *
                      </label>
                      <input
                        id="f-name"
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full border-b border-[#141517]/20 bg-transparent py-3 text-sm text-[#141517] placeholder:text-[#141517]/40 focus:border-[#0F65D8] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="f-comp" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5D63] mb-1">
                        Company
                      </label>
                      <input
                        id="f-comp"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company"
                        className="w-full border-b border-[#141517]/20 bg-transparent py-3 text-sm text-[#141517] placeholder:text-[#141517]/40 focus:border-[#0F65D8] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="f-email" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5D63] mb-1">
                        Email Address *
                      </label>
                      <input
                        id="f-email"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address"
                        className="w-full border-b border-[#141517]/20 bg-transparent py-3 text-sm text-[#141517] placeholder:text-[#141517]/40 focus:border-[#0F65D8] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="f-phone" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5D63] mb-1">
                        Phone Number
                      </label>
                      <input
                        id="f-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number"
                        className="w-full border-b border-[#141517]/20 bg-transparent py-3 text-sm text-[#141517] placeholder:text-[#141517]/40 focus:border-[#0F65D8] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="f-msg" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5D63] mb-1">
                      Your Message *
                    </label>
                    <textarea
                      id="f-msg"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Your Message"
                      className="w-full border-b border-[#141517]/20 bg-transparent py-3 text-sm text-[#141517] placeholder:text-[#141517]/40 focus:border-[#0F65D8] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <MagneticButton type="submit" variant="cobalt">
                      Send Message
                      <Send className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
