import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppButton';
import { NAV_LINKS, SITE } from '../data/site';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollY = useScrollPosition();
  const { pathname } = useLocation();
  const isScrolled = scrollY > 18;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full overflow-hidden transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-[#EEF2E7]/96 backdrop-blur-md border-[#D4B06A]/55 shadow-[0_8px_24px_rgba(22,74,50,0.12)]'
          : 'bg-gradient-to-r from-[#E6EFE2] via-[#F4EFE2] to-[#E6EFE2] border-[#D4B06A]/45 shadow-[0_4px_18px_rgba(22,74,50,0.08)]'
      }`}
    >
      {/* Gold & sage ornamental kolam pattern overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 navbar-heritage-pattern z-0"
      />

      {/* Subtle golden wave accent ribbons */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full z-0"
      >
        <path
          d="M0 58 C 140 42, 260 66, 390 80 L 0 80 Z"
          fill="#D4B06A"
          opacity="0.14"
        />
        <path
          d="M1100 80 C 1220 50, 1340 36, 1440 46 L 1440 80 Z"
          fill="#7AA86E"
          opacity="0.16"
        />
        <path
          d="M0 66 C 120 50, 235 68, 330 80"
          stroke="#C89B3C"
          strokeWidth="1.2"
          strokeOpacity="0.35"
          fill="none"
        />
        <path
          d="M1140 80 C 1245 58, 1350 48, 1440 52"
          stroke="#C89B3C"
          strokeWidth="1.2"
          strokeOpacity="0.32"
          fill="none"
        />
      </svg>

      {/* Delicate botanical edge framing */}
      <img
        src="/images/decor/thulasi-leaves.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden xl:block absolute -top-5 -left-10 w-28 rotate-[158deg] -scale-x-100 opacity-85 z-0"
      />
      <img
        src="/images/decor/floral-leaves.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden xl:block absolute -bottom-2 -right-3 w-20 h-20 object-contain opacity-90 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[74px] sm:h-[82px] gap-4">
          {/* Left: Logo + Brand Name + Divider */}
          <div className="flex items-center gap-5 shrink-0">
            <Link
              to="/"
              className="flex items-center gap-3 shrink-0 group focus-visible:outline-[#D99A20]"
              aria-label="Thulasi Residency Home"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0">
                <img
                  src={SITE.logo}
                  alt="Thulasi Residency Logo"
                  className="w-full h-full object-contain drop-shadow-xs"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.05em] text-[#10442C] group-hover:text-[#1d5b3e] transition-colors">
                  THULASI
                </span>
                <span className="font-sans text-[10px] sm:text-[10.5px] font-semibold tracking-[0.26em] text-[#9A650A] uppercase mt-1">
                  Residency
                </span>
              </div>
            </Link>

            <span
              aria-hidden="true"
              className="hidden lg:block h-8 w-[1px] bg-[#C8B288]/70"
            />
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-1.5 xl:gap-2.5"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-1.5 rounded-full text-[14px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-[#FFFDF7]'
                      : 'text-[#17412B] hover:text-[#0C2D1B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#164A32] to-[#1F5E40] shadow-[0_4px_14px_rgba(22,74,50,0.24)] border border-[#D99A20]/35 -z-10"
                      />
                    )}
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: CTA Button */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C48B14] text-[#FFFDF7] border border-[#DFBC71]/70 px-5 py-2.5 text-[13.5px] font-semibold tracking-wide hover:bg-[#A67410] shadow-[0_6px_16px_rgba(166,116,16,0.22)] transition-all duration-300 group whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#FFFDF7]" />
              <span>Book Your Stay</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C8B288] bg-[#FFFDF7]/90 text-[#10442C] hover:bg-[#F6E8C8] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#F4EFE2] border-t border-[#D4B06A]/35"
          >
            <nav
              className="px-4 py-4 flex flex-col gap-1"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-full text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#164A32] text-[#FFFDF7]'
                        : 'text-[#17412B] hover:bg-[#E6EFE2]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-3 mt-2 border-t border-[#D4B06A]/30">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C48B14] text-[#FFFDF7] px-5 py-3 text-sm font-semibold tracking-wide hover:bg-[#A67410] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Book Your Stay</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
