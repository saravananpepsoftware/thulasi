import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Navigation,
  Leaf,
  Building2,
  ArrowDown,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import PageMeta from '../components/PageMeta';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import { SITE } from '../data/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const NIGHT_STARS = [
  { top: '14%', left: '16%', size: 3, dur: '3.2s', delay: '0s' },
  { top: '26%', left: '34%', size: 2.5, dur: '4.1s', delay: '0.8s' },
  { top: '12%', left: '62%', size: 3, dur: '3.8s', delay: '1.4s' },
  { top: '34%', left: '84%', size: 2.5, dur: '3.5s', delay: '0.4s' },
  { top: '58%', left: '12%', size: 3, dur: '4.4s', delay: '1.9s' },
  { top: '76%', left: '78%', size: 2.5, dur: '3.6s', delay: '1.1s' },
  { top: '84%', left: '28%', size: 2, dur: '4.2s', delay: '2.1s' },
];

export default function Contact() {
  const [isDark, setIsDark] = useState(false);
  const [pullOffset, setPullOffset] = useState(0);
  const [swingPulse, setSwingPulse] = useState(0);
  const dragStartY = useRef(null);
  const didToggleOnDrag = useRef(false);

  const toggleLight = () => {
    setIsDark((prev) => !prev);
    setSwingPulse((p) => p + 1);
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartY.current = e.clientY;
    didToggleOnDrag.current = false;
  };

  const handlePointerMove = (e) => {
    if (dragStartY.current === null) return;
    const dy = Math.max(0, Math.min(34, e.clientY - dragStartY.current));
    setPullOffset(dy);
    if (dy >= 20 && !didToggleOnDrag.current) {
      didToggleOnDrag.current = true;
      toggleLight();
    }
  };

  const handlePointerUp = () => {
    if (dragStartY.current === null) return;
    if (!didToggleOnDrag.current) {
      // Short click also pulls the thread down briefly and toggles the lantern
      setPullOffset(20);
      toggleLight();
      setTimeout(() => setPullOffset(0), 170);
    } else {
      setPullOffset(0);
    }
    dragStartY.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setPullOffset(20);
      toggleLight();
      setTimeout(() => setPullOffset(0), 170);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact Thulasi Residency in Mannargudi, Tamil Nadu. Call S. Anbarasi on 9994308498, email thulasikudilinfo@gmail.com, or send a stay enquiry via WhatsApp."
      />

      {/* Unified Contact Hero & Grid Section — toggles Light (Lamp ON) ⇄ Dark (Lamp OFF) */}
      <section
        className={`relative pt-7 sm:pt-9 pb-10 lg:pb-12 overflow-hidden transition-colors duration-700 ${
          isDark
            ? 'bg-gradient-to-br from-[#0B1E14] via-[#0F271B] to-[#08170F]'
            : 'bg-gradient-to-br from-[#FFFCF5] via-[#FBF5EA] to-[#F6EFE1]'
        }`}
      >
        {/* Subtle night-mode firefly / star specks */}
        <div
          aria-hidden="true"
          className={`pointer-events-none select-none absolute inset-0 transition-opacity duration-700 ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {NIGHT_STARS.map((star, idx) => (
            <span
              key={idx}
              className="night-star absolute rounded-full bg-[#F4D58A]"
              style={{
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
                '--twinkle-duration': star.dur,
                '--twinkle-delay': star.delay,
              }}
            />
          ))}
        </div>

        {/* Top-left crisp green foliage */}
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className={`pointer-events-none select-none absolute -top-8 -left-12 w-44 sm:w-52 lg:w-60 rotate-[158deg] -scale-x-100 transition-all duration-700 ${
            isDark
              ? 'brightness-[0.65] saturate-[0.8] opacity-80'
              : 'drop-shadow-[0_8px_16px_rgba(67,131,75,0.14)]'
          }`}
        />

        {/* Interactive Pendulum Hanging Brass Lantern + Pull Thread (all screen sizes) */}
        <div className="block absolute -top-2 right-1 sm:right-3 lg:right-7 z-30">
          <motion.div
            key={swingPulse}
            initial={swingPulse > 0 ? { rotate: isDark ? 6 : -6 } : false}
            animate={{ rotate: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 8 }}
            className="origin-top"
          >
            <div className="lantern-pendulum flex flex-col items-center">
              {/* Lantern body with ON/OFF light halo */}
              <div className="relative flex justify-center">
                {/* Warm glowing halo (visible when light ON) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-9 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full bg-[#F9D97C]/55 blur-2xl transition-all duration-700 ${
                    isDark ? 'opacity-0 scale-50' : 'opacity-100 scale-100'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-11 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-[#FFF5CC]/65 blur-lg transition-all duration-500 ${
                    isDark ? 'opacity-0' : 'opacity-90'
                  }`}
                />
                <img
                  src="/images/decor/hanging-lantern.png"
                  alt={isDark ? 'Lantern turned off' : 'Glowing hanging brass lantern'}
                  draggable={false}
                  className={`pointer-events-none select-none relative w-11 sm:w-16 lg:w-20 h-auto transition-all duration-700 ${
                    isDark
                      ? 'brightness-[0.42] saturate-[0.22] contrast-[1.08] drop-shadow-[0_12px_20px_rgba(0,0,0,0.55)]'
                      : 'brightness-105 saturate-110 drop-shadow-[0_12px_24px_rgba(183,121,18,0.28)]'
                  }`}
                />
              </div>

              {/* Pullable braided thread + brass handle */}
              <button
                type="button"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                aria-label={
                  isDark
                    ? 'Pull thread to turn lantern on and switch to light mode'
                    : 'Pull thread to turn lantern off and switch to dark mode'
                }
                title={isDark ? 'Pull to turn light ON' : 'Pull to turn light OFF'}
                className="group relative -mt-1 flex flex-col items-center cursor-grab active:cursor-grabbing touch-none focus-visible:outline-[#F4D58A] rounded-full px-3 pb-2"
              >
                {/* Vertical golden braided cord (stretches smoothly as user pulls) */}
                <span
                  aria-hidden="true"
                  className={`block w-[2px] rounded-full transition-colors duration-500 ${
                    isDark
                      ? 'bg-gradient-to-b from-[#9E844A] via-[#D9B664] to-[#F4D58A]'
                      : 'bg-gradient-to-b from-[#7E5B1A] via-[#B78521] to-[#D99A20]'
                  }`}
                  style={{
                    height: `${56 + pullOffset}px`,
                    transition:
                      dragStartY.current !== null
                        ? 'none'
                        : 'height 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }}
                />

                {/* Small connecting brass knot */}
                <span
                  aria-hidden="true"
                  className="block w-2 h-2 rounded-full bg-[#B78521] border border-[#F4D58A]/70 -mt-0.5"
                />

                {/* Tactile brass knot & highlighted interactive Pull Here button */}
                <span
                  className={`pull-bead-pulse mt-0.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[8.5px] sm:text-[10.5px] font-bold tracking-[0.1em] uppercase border transition-all duration-300 group-hover:scale-105 group-active:scale-95 ${
                    isDark
                      ? 'bg-gradient-to-b from-[#F4D58A] to-[#D99A20] text-[#0B1E14] border-[#FFFDF7]/75 shadow-[0_6px_18px_rgba(244,213,138,0.45)]'
                      : 'bg-gradient-to-b from-[#1A583B] to-[#0E442A] text-[#FFFDF7] border-[#F4D58A]/75 shadow-[0_6px_18px_rgba(14,68,42,0.32)] group-hover:from-[#D99A20] group-hover:to-[#B77912]'
                  }`}
                >
                  <span>Pull Here</span>
                  <ArrowDown className="w-2.5 h-2.5 sm:w-3 sm:h-3 animate-bounce" strokeWidth={2.5} />
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Soft blurred palm silhouette bottom-right background */}
        <img
          src="/images/decor/palm-leaves.png"
          alt=""
          aria-hidden="true"
          className={`pointer-events-none select-none hidden md:block absolute bottom-14 -right-12 w-48 blur-[2px] rotate-[16deg] transition-opacity duration-700 ${
            isDark ? 'opacity-10 brightness-50' : 'opacity-25'
          }`}
        />

        {/* Bottom-right crisp green sprig */}
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className={`pointer-events-none select-none hidden sm:block absolute -bottom-10 -right-10 w-40 lg:w-48 -rotate-[12deg] transition-all duration-700 ${
            isDark
              ? 'brightness-[0.6] saturate-[0.75] opacity-75'
              : 'drop-shadow-[0_8px_16px_rgba(22,74,50,0.14)]'
          }`}
        />

        {/* Bottom-left traditional tiled cottage porch */}
        <img
          src="/images/decor/contact-cottage.png"
          alt=""
          aria-hidden="true"
          className={`pointer-events-none select-none hidden lg:block absolute bottom-0 -left-8 w-52 xl:w-64 h-auto transition-all duration-700 ${
            isDark
              ? 'brightness-[0.68] saturate-[0.82] opacity-85'
              : 'opacity-95 drop-shadow-[0_10px_24px_rgba(22,74,50,0.12)]'
          }`}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Page Header */}
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-7">
            <div className="inline-flex items-center gap-4 mb-3">
              <span
                className={`h-[2.5px] w-12 sm:w-16 transition-colors duration-700 ${
                  isDark ? 'bg-[#F4D58A]' : 'bg-[#B77912]'
                }`}
              />
              <span
                className={`text-xl sm:text-2xl lg:text-[2rem] font-bold tracking-[0.2em] uppercase transition-colors duration-700 ${
                  isDark ? 'text-[#F4D58A]' : 'text-[#8E5B08]'
                }`}
              >
                Contact Us
              </span>
              <span
                className={`h-[2.5px] w-12 sm:w-16 transition-colors duration-700 ${
                  isDark ? 'bg-[#F4D58A]' : 'bg-[#B77912]'
                }`}
              />
            </div>

            <h1
              className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight transition-colors duration-700 ${
                isDark ? 'text-[#FFFDF7]' : 'text-[#10442C]'
              }`}
            >
              Get in Touch with Thulasi Residency
            </h1>

            <p
              className={`mt-1.5 text-[14px] sm:text-[15px] font-medium transition-colors duration-700 ${
                isDark ? 'text-[#D4E2D6]' : 'text-[#2E3C34]'
              }`}
            >
              Have a question, need a room or planning your stay? We&apos;re
              here to help you.
            </p>

            <div className="flex items-center justify-center gap-3 mt-2.5">
              <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#D99A20]" />
              <Leaf
                className={`w-4 h-4 -rotate-12 transition-colors duration-700 ${
                  isDark
                    ? 'text-[#F4D58A] fill-[#F4D58A]/25'
                    : 'text-[#3F7E3D] fill-[#7BB347]/40'
                }`}
                strokeWidth={1.6}
              />
              <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#D99A20]" />
            </div>
          </div>

          {/* Two-Column Modern Contact Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {/* Left: Unified Modern Concierge Panel */}
            <Reveal variant="slideLeft" className="lg:col-span-5">
              <div
                className={`h-full rounded-[28px] backdrop-blur-md border overflow-hidden flex flex-col divide-y transition-all duration-700 ${
                  isDark
                    ? 'bg-[#122D1F]/92 border-[#F4D58A]/22 shadow-[0_24px_60px_rgba(0,0,0,0.45)] divide-[#F4D58A]/14'
                    : 'bg-[#FFFFFF]/92 border-[#E5D3B3]/80 shadow-[0_20px_54px_rgba(16,68,44,0.07)] divide-[#EFE4CE]'
                }`}
              >
                {/* Header / Property */}
                <div
                  className={`relative p-6 transition-colors duration-700 ${
                    isDark
                      ? 'bg-gradient-to-br from-[#173A28] to-[#122D1F]'
                      : 'bg-gradient-to-br from-[#FBF6EA] to-[#FFFFFF]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2
                        className={`font-serif text-[1.9rem] font-bold leading-none transition-colors duration-700 ${
                          isDark ? 'text-[#FFFDF7]' : 'text-[#10442C]'
                        }`}
                      >
                        {SITE.name}
                      </h2>
                      <p
                        className={`text-[13px] mt-1.5 transition-colors duration-700 ${
                          isDark ? 'text-[#C8D9CC]' : 'text-[#4C5A51]'
                        }`}
                      >
                        Hosted by{' '}
                        <span
                          className={`font-semibold transition-colors duration-700 ${
                            isDark ? 'text-[#F4D58A]' : 'text-[#10442C]'
                          }`}
                        >
                          {SITE.contactPerson}
                        </span>
                      </p>
                    </div>
                    <Building2
                      aria-hidden="true"
                      className={`w-11 h-11 shrink-0 mt-1 transition-colors duration-700 ${
                        isDark ? 'text-[#F4D58A]/30' : 'text-[#D9B972]/40'
                      }`}
                      strokeWidth={1.3}
                    />
                  </div>
                </div>

                {/* Phone Row */}
                <div
                  className={`p-5 sm:px-6 transition-colors duration-300 ${
                    isDark ? 'hover:bg-[#163827]/70' : 'hover:bg-[#FCF8F0]/70'
                  }`}
                >
                  <div className="flex items-center gap-3.5 mb-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-700 ${
                        isDark ? 'bg-[#F4D58A]/14' : 'bg-[#E6EFE2]'
                      }`}
                    >
                      <Phone
                        className={`w-4 h-4 transition-colors duration-700 ${
                          isDark ? 'text-[#F4D58A]' : 'text-[#10442C]'
                        }`}
                        strokeWidth={1.9}
                      />
                    </div>
                    <div>
                      <p
                        className={`text-[10px] font-bold tracking-[0.18em] uppercase transition-colors duration-700 ${
                          isDark ? 'text-[#F4D58A]' : 'text-[#B77912]'
                        }`}
                      >
                        Phone & WhatsApp
                      </p>
                      <p
                        className={`font-numerals text-[1.25rem] font-semibold tracking-wide leading-tight transition-colors duration-700 ${
                          isDark ? 'text-[#FFFDF7]' : 'text-[#10442C]'
                        }`}
                      >
                        {SITE.phoneRaw}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-[50px]">
                    <a
                      href={`tel:+91${SITE.phoneRaw}`}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11.5px] font-semibold transition-colors ${
                        isDark
                          ? 'bg-[#D99A20] text-[#FFFDF7] hover:bg-[#B77912]'
                          : 'bg-[#0E442A] text-[#FFFDF7] hover:bg-[#165938]'
                      }`}
                    >
                      <Phone
                        className={`w-3 h-3 ${
                          isDark ? 'text-[#FFFDF7]' : 'text-[#F4D58A]'
                        }`}
                      />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[11.5px] font-semibold transition-colors ${
                        isDark
                          ? 'bg-[#0C2116] text-[#FFFDF7] border-[#F4D58A]/35 hover:border-[#F4D58A] hover:bg-[#173A28]'
                          : 'bg-[#FFFFFF] text-[#10442C] border-[#D9C7A3] hover:border-[#D99A20] hover:bg-[#FDF6E7]'
                      }`}
                    >
                      <WhatsAppIcon
                        className={`w-3.5 h-3.5 ${
                          isDark ? 'text-[#F4D58A]' : 'text-[#3F7E3D]'
                        }`}
                      />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Email Row */}
                <div
                  className={`p-5 sm:px-6 transition-colors duration-300 ${
                    isDark ? 'hover:bg-[#163827]/70' : 'hover:bg-[#FCF8F0]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-700 ${
                          isDark ? 'bg-[#F4D58A]/14' : 'bg-[#E6EFE2]'
                        }`}
                      >
                        <Mail
                          className={`w-4 h-4 transition-colors duration-700 ${
                            isDark ? 'text-[#F4D58A]' : 'text-[#10442C]'
                          }`}
                          strokeWidth={1.9}
                        />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-[10px] font-bold tracking-[0.18em] uppercase transition-colors duration-700 ${
                            isDark ? 'text-[#F4D58A]' : 'text-[#B77912]'
                          }`}
                        >
                          Email
                        </p>
                        <p
                          className={`text-[14px] font-semibold truncate transition-colors duration-700 ${
                            isDark ? 'text-[#FFFDF7]' : 'text-[#10442C]'
                          }`}
                        >
                          {SITE.email}
                        </p>
                      </div>
                    </div>
                    <a
                      href={`mailto:${SITE.email}`}
                      className={`shrink-0 inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                        isDark
                          ? 'bg-[#F4D58A]/15 text-[#F4D58A] border-[#F4D58A]/40 hover:bg-[#F4D58A]/25'
                          : 'bg-[#F8EFE0] text-[#8E5B08] border-[#E6CA8A] hover:bg-[#F2E2C4]'
                      }`}
                    >
                      <span>Email</span>
                    </a>
                  </div>
                </div>

                {/* Address Row — Both Properties */}
                <div
                  className={`p-5 sm:px-6 flex-1 flex flex-col justify-between gap-4 transition-colors duration-300 ${
                    isDark ? 'hover:bg-[#163827]/70' : 'hover:bg-[#FCF8F0]/70'
                  }`}
                >
                  {/* Thulasi Residency Address */}
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-700 ${
                        isDark ? 'bg-[#F4D58A]/14' : 'bg-[#E6EFE2]'
                      }`}
                    >
                      <MapPin
                        className={`w-4 h-4 transition-colors duration-700 ${
                          isDark ? 'text-[#F4D58A]' : 'text-[#10442C]'
                        }`}
                        strokeWidth={1.9}
                      />
                    </div>
                    <div className="flex-1">
                      <p
                        className={`text-[10px] font-bold tracking-[0.18em] uppercase mb-1 transition-colors duration-700 ${
                          isDark ? 'text-[#F4D58A]' : 'text-[#B77912]'
                        }`}
                      >
                        Thulasi Residency
                      </p>
                      <address
                        className={`not-italic text-[12px] leading-relaxed transition-colors duration-700 ${
                          isDark ? 'text-[#D4E2D6]' : 'text-[#35433B]'
                        }`}
                      >
                        {SITE.addressLines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                      <a
                        href={SITE.mapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#C48B14] text-[#FFFDF7] px-4 py-1.5 text-[11px] font-semibold hover:bg-[#A67410] transition-colors shadow-sm"
                      >
                        <Navigation className="w-3 h-3" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>

                  {/* Subtle Divider */}
                  <div
                    className={`h-[1px] w-full transition-colors duration-700 ${
                      isDark ? 'bg-[#F4D58A]/15' : 'bg-[#EFE4CE]'
                    }`}
                  />

                  {/* Thulasi Holidays Address */}
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-700 ${
                        isDark ? 'bg-[#F4D58A]/14' : 'bg-[#E6EFE2]'
                      }`}
                    >
                      <MapPin
                        className={`w-4 h-4 transition-colors duration-700 ${
                          isDark ? 'text-[#F4D58A]' : 'text-[#10442C]'
                        }`}
                        strokeWidth={1.9}
                      />
                    </div>
                    <div className="flex-1">
                      <p
                        className={`text-[10px] font-bold tracking-[0.18em] uppercase mb-1 transition-colors duration-700 ${
                          isDark ? 'text-[#F4D58A]' : 'text-[#B77912]'
                        }`}
                      >
                        Thulasi Holidays
                      </p>
                      <address
                        className={`not-italic text-[12px] leading-relaxed transition-colors duration-700 ${
                          isDark ? 'text-[#D4E2D6]' : 'text-[#35433B]'
                        }`}
                      >
                        {SITE.holidaysAddressLines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                      <a
                        href={SITE.holidaysMapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#C48B14] text-[#FFFDF7] px-4 py-1.5 text-[11px] font-semibold hover:bg-[#A67410] transition-colors shadow-sm"
                      >
                        <Navigation className="w-3 h-3" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Modern Enquiry Form Card */}
            <Reveal variant="slideRight" delay={0.1} className="lg:col-span-7">
              <ContactForm isDark={isDark} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Google Maps Embed */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-[#F6EFE1] to-[#FBF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B77912] mb-1.5">
                Directions
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#164A32]">
                Find Us in Mannargudi
              </h2>
            </div>
            <a
              href={SITE.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#164A32] text-[#FFFDF7] px-6 py-2.5 text-sm font-medium hover:bg-[#1e5c3f] transition-colors"
            >
              <Navigation className="w-4 h-4 text-[#F4D58A]" />
              <span>Open in Google Maps</span>
            </a>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[#D99A20]/35 shadow-[0_14px_40px_rgba(22,74,50,0.08)] bg-[#FFFFFF] h-[380px] sm:h-[440px]">
            <iframe
              title="Thulasi Residency Google Map"
              src={SITE.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
