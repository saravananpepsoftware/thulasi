import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppButton';
import { SITE } from '../data/site';
import { ROOMS } from '../data/rooms';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#164A32] text-[#FFFDF7]">
      {/* Scenic village sunrise footer background */}
      <img
        src="/images/decor/footer-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-bottom"
      />

      {/* Subtle dark Thulasi-green opacity overlay for crisp readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(12,34,22,0.58) 0%, rgba(14,38,24,0.44) 55%, rgba(12,32,20,0.42) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 mb-4">
              <div className="w-14 h-14 shrink-0">
                <img
                  src={SITE.logo}
                  alt="Thulasi Residency Logo"
                  className="w-full h-full object-contain drop-shadow-md"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-bold text-[#FFFDF7] drop-shadow-sm">
                  THULASI
                </span>
                <span className="font-sans text-[10px] font-semibold tracking-[0.26em] text-[#F4D58A] uppercase mt-1">
                  Residency
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-[#F4EFE3] max-w-xs drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
              A peaceful village escape, built like home. Experience warm
              hospitality, spotless rooms and comfortable stays at Thulasi
              Residency, Mannargudi.
            </p>

            <div className="flex items-center gap-3 mt-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-[#F4D58A]/60 bg-[#FFFDF7]/15 backdrop-blur-sm text-[#FFFDF7] inline-flex items-center justify-center hover:bg-[#D99A20] hover:border-[#D99A20] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={`tel:+91${SITE.phoneRaw}`}
                aria-label="Call Thulasi Residency"
                className="w-10 h-10 rounded-full border border-[#F4D58A]/60 bg-[#FFFDF7]/15 backdrop-blur-sm text-[#FFFDF7] inline-flex items-center justify-center hover:bg-[#D99A20] hover:border-[#D99A20] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email Thulasi Residency"
                className="w-10 h-10 rounded-full border border-[#F4D58A]/60 bg-[#FFFDF7]/15 backdrop-blur-sm text-[#FFFDF7] inline-flex items-center justify-center hover:bg-[#D99A20] hover:border-[#D99A20] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Room Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl font-semibold text-[#FFFDF7] mb-2 drop-shadow-sm">
              Room Categories
            </h3>
            <div className="w-10 h-[1.5px] bg-[#F4D58A] mb-4" />
            <ul className="space-y-3 text-sm font-medium">
              {ROOMS.map((room) => (
                <li key={room.id}>
                  <Link
                    to={`/rooms#${room.id}`}
                    className="text-[#F4EFE3] hover:text-[#F4D58A] transition-colors inline-flex items-center gap-1.5 group drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F4D58A]/80 group-hover:bg-[#FFFDF7] transition-colors" />
                    <span>{room.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details — Two Separate Addresses */}
          <div className="sm:col-span-2 lg:col-span-6">
            <h3 className="font-serif text-xl font-semibold text-[#FFFDF7] mb-2 drop-shadow-sm">
              Contact Details
            </h3>
            <div className="w-10 h-[1.5px] bg-[#F4D58A] mb-4" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Thulasi Residency Address */}
              <div className="text-sm font-medium text-[#F4EFE3] drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F4D58A] mb-2">
                  Thulasi Residency
                </p>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F4D58A] shrink-0 mt-1" />
                  <address className="not-italic leading-snug">
                    {SITE.addressLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
                <a
                  href={SITE.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 ml-6 inline-flex items-center gap-1 text-[11px] font-bold tracking-wide uppercase text-[#F4D58A] hover:text-[#FFFDF7] transition-colors"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Thulasi Holidays Address */}
              <div className="text-sm font-medium text-[#F4EFE3] drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F4D58A] mb-2">
                  Thulasi Holidays
                </p>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F4D58A] shrink-0 mt-1" />
                  <address className="not-italic leading-snug">
                    {SITE.holidaysAddressLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
                <a
                  href={SITE.holidaysMapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 ml-6 inline-flex items-center gap-1 text-[11px] font-bold tracking-wide uppercase text-[#F4D58A] hover:text-[#FFFDF7] transition-colors"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Shared Phone & Email */}
            <div className="mt-5 pt-4 border-t border-[#FFFDF7]/20 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm font-medium text-[#F4EFE3]">
              <a
                href={`tel:+91${SITE.phoneRaw}`}
                className="font-numerals inline-flex items-center gap-2 hover:text-[#F4D58A] transition-colors drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
              >
                <Phone className="w-4 h-4 text-[#F4D58A] shrink-0" />
                <span>{SITE.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 hover:text-[#F4D58A] transition-colors break-all drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
              >
                <Mail className="w-4 h-4 text-[#F4D58A] shrink-0" />
                <span>{SITE.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip over the mossy stone wall */}
      <div className="relative z-10 border-t border-[#FFFDF7]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-medium text-[#FFFDF7] drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] text-center sm:text-left">
          <p>© 2026 Thulasi Residency. All Rights Reserved.</p>
          <p>Mannargudi, Thiruvarur District, Tamil Nadu</p>
          <a
            href="https://pepsoftwares.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:text-right hover:text-[#F4D58A] underline underline-offset-4 decoration-[#F4D58A]/60 hover:decoration-[#F4D58A] transition-colors"
          >
            Designed and Developed by{' '}
            <span className="font-semibold text-[#F4D58A]">Pep Software</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
