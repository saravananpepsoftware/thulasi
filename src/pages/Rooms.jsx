import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BedDouble, Leaf, Phone, Users } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import PageMeta from '../components/PageMeta';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import HeritageBackground from '../components/HeritageBackground';
import { ROOMS, HOLIDAY_ROOMS } from '../data/rooms';
import { SITE } from '../data/site';
import { buildRoomWhatsAppUrl } from '../utils/whatsapp';

export default function Rooms() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [hash]);

  return (
    <>
      <PageMeta
        title="Rooms & Tariff"
        description="View room categories and tariffs at Thulasi Residency, Mannargudi: Suit Room (₹2,000), Deluxe Room (₹3,000), and Premium Room (₹4,000)."
      />

      {/* Page Hero with full uncut Rooms & Tariff banner */}
      <section className="relative w-full bg-[#FFFDF7] overflow-hidden">
        <motion.img
          src="/images/property/rooms-hero.jpg"
          alt="Spotless guest bedroom at Thulasi Residency"
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none block w-full h-auto min-h-[260px] object-cover md:object-fill"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#FFFDF7]/78 md:bg-transparent"
        />

        <div className="absolute inset-0 z-10 flex items-center">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="w-full md:w-[46%] text-center mx-auto md:mx-0">
            <motion.p
              initial={{ opacity: 0, y: 12, letterSpacing: '0.32em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.24em' }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] sm:text-xs font-bold uppercase text-[#B7821A] mb-3"
            >
              Accommodations & Tariff
            </motion.p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.55rem] font-medium text-[#164A32] leading-[1.08] tracking-tight">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Find Your
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Perfect Stay
              </motion.span>
            </h1>

            <div className="flex items-center justify-center gap-3.5 my-5">
              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="h-[1px] w-14 sm:w-16 bg-gradient-to-r from-transparent to-[#D9A842] origin-right"
              />
              <motion.span
                initial={{ scale: 0.6, opacity: 0, rotate: -18 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex"
              >
                <Leaf className="w-4 h-4 text-[#2F6A3E]" strokeWidth={1.6} />
              </motion.span>
              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="h-[1px] w-14 sm:w-16 bg-gradient-to-l from-transparent to-[#D9A842] origin-left"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="text-[13px] sm:text-base text-[#3D4A42] leading-relaxed"
            >
              Comfortable accommodation at affordable prices.
            </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Room Showcase Sections */}
      <section className="relative py-20 lg:py-28 bg-heritage-pattern overflow-hidden">
        <HeritageBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Rooms"
            title="Thulasi Residency"
            className="mb-14 lg:mb-20"
          />
          <div className="space-y-20 lg:space-y-28">
          {ROOMS.map((room, idx) => {
            const imageLeft = idx % 2 === 0;
            return (
              <div
                key={room.id}
                id={room.id}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <Reveal
                  variant={imageLeft ? 'clipReveal' : 'zoomSoft'}
                  className={`lg:col-span-6 ${
                    imageLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative rounded-3xl overflow-hidden border border-[#D99A20]/35 shadow-[0_18px_48px_rgba(22,74,50,0.09)] aspect-[4/3] bg-[#F8EBD0]/35 group">
                    <img
                      src={room.image}
                      alt={room.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF7]/95 border border-[#D99A20]/45 px-3.5 py-1.5 text-xs font-semibold text-[#164A32] shadow-sm">
                      <BedDouble className="w-3.5 h-3.5 text-[#43834B]" />
                      <span>Total Rooms: {room.count}</span>
                    </div>
                  </div>
                </Reveal>

                <Reveal
                  variant={imageLeft ? 'slideRight' : 'slideLeft'}
                  delay={0.1}
                  className={`lg:col-span-6 ${
                    imageLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B77912] mb-2">
                    Room Category 0{idx + 1}
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#164A32] leading-tight">
                    {room.name}
                  </h2>

                  <div className="gold-rule-left w-24 my-5" />

                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="rounded-2xl bg-[#FBF5E9] border border-[#D99A20]/35 px-5 py-3">
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-[#4C5A51] block">
                        Tariff
                      </span>
                      <span className="font-numerals text-2xl sm:text-[1.7rem] font-semibold text-[#9A650A]">
                        {room.priceFormatted}
                      </span>
                      <span className="text-xs text-[#4C5A51] ml-1">
                        per night
                      </span>
                    </div>

                    <div className="rounded-2xl bg-[#E8F1E7]/75 border border-[#43834B]/25 px-5 py-3">
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-[#4C5A51] block">
                        Availability
                      </span>
                      <span className="font-numerals text-2xl sm:text-[1.7rem] font-semibold text-[#164A32]">
                        {room.count}
                      </span>
                      <span className="text-xs text-[#4C5A51] ml-1">
                        {room.count === 1 ? 'Room' : 'Rooms'}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-[#E8F1E7]/90 border border-[#2F7A3E]/35 px-5 py-3 flex flex-col justify-center">
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-[#4C5A51] block">
                        Food
                      </span>
                      <span className="inline-flex items-center gap-2 mt-0.5">
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-[1.5px] border-[#1F7A36]"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#1F7A36]" />
                        </span>
                        <span className="font-sans text-lg sm:text-[1.2rem] font-bold text-[#164A32] leading-tight">
                          Veg Only
                        </span>
                      </span>
                    </div>
                  </div>

                  <p className="text-[15px] sm:text-base text-[#3D4A42] leading-relaxed mb-8">
                    {room.detailDescription}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildRoomWhatsAppUrl(room.name, room.priceFormatted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#164A32] text-[#FFFDF7] border border-[#164A32] px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-[#1e5c3f] hover:border-[#D99A20] shadow-sm transition-all"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#F4D58A]" />
                      <span>Book This Room</span>
                    </a>
                    <a
                      href={`tel:+91${SITE.phoneRaw}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFFFFF] text-[#164A32] border border-[#D99A20]/50 px-6 py-3.5 text-sm font-medium hover:bg-[#FBF5E9] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#43834B]" />
                      <span>Call to Enquire</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            );
          })}
          </div>
        </div>
      </section>

      {/* Tariff Comparison Table */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-[#FFFBF3] to-[#FBF5E9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Quick Overview"
            title="Tariff Comparison"
            description="Compare our currently listed room categories and nightly tariffs at a glance."
            className="mb-12"
          />

          <Reveal variant="zoomSoft" className="bg-[#FFFFFF] rounded-3xl border border-[#D99A20]/35 overflow-hidden shadow-[0_12px_36px_rgba(22,74,50,0.06)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-[#E8F1E7]/75 border-b border-[#D99A20]/30">
                    <th className="py-4 px-6 font-serif text-lg font-semibold text-[#164A32]">
                      Room Category
                    </th>
                    <th className="py-4 px-6 font-serif text-lg font-semibold text-[#164A32]">
                      Total Rooms
                    </th>
                    <th className="py-4 px-6 font-serif text-lg font-semibold text-[#164A32]">
                      Tariff / Night
                    </th>
                    <th className="py-4 px-6 font-serif text-lg font-semibold text-[#164A32] text-right">
                      Enquiry
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ROOMS.map((room, idx) => (
                    <tr
                      key={room.id}
                      className={`border-b border-[#D99A20]/15 last:border-b-0 ${
                        idx % 2 === 1 ? 'bg-[#FFFDF7]' : 'bg-[#FFFFFF]'
                      }`}
                    >
                      <td className="py-5 px-6 font-serif text-xl font-semibold text-[#164A32]">
                        {room.name}
                      </td>
                      <td className="py-5 px-6 text-sm text-[#3D4A42]">
                        {room.countLabel}
                      </td>
                      <td className="py-5 px-6 font-numerals text-lg font-semibold text-[#9A650A]">
                        {room.priceFormatted}
                      </td>
                      <td className="py-5 px-6 text-right">
                        <a
                          href={buildRoomWhatsAppUrl(
                            room.name,
                            room.priceFormatted
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#164A32] text-[#FFFDF7] px-4 py-2 text-xs font-medium hover:bg-[#1e5c3f] transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-[#F4D58A]" />
                          <span>Book Now</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <p className="mt-6 text-center text-xs sm:text-sm text-[#59685E]">
            For availability, group stays, or additional enquiries across our
            property, please contact us directly at{' '}
            <a
              href={`tel:+91${SITE.phoneRaw}`}
              className="font-semibold text-[#164A32] hover:text-[#B77912]"
            >
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Thulasi Holidays Section */}
      <section className="relative py-20 lg:py-28 bg-heritage-pattern overflow-hidden">
        <HeritageBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Holiday Stays"
            title="Thulasi Holidays"
            description="Private suites and full cottage stays for couples, families, and groups."
            className="mb-14 lg:mb-20"
          />

          <div className="space-y-20 lg:space-y-28">
            {HOLIDAY_ROOMS.map((room, idx) => {
              const imageLeft = idx % 2 === 0;
              return (
                <div
                  key={room.id}
                  id={room.id}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  <Reveal
                    variant={imageLeft ? 'clipReveal' : 'zoomSoft'}
                    className={`lg:col-span-6 ${
                      imageLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="relative rounded-3xl overflow-hidden border border-[#D99A20]/35 shadow-[0_18px_48px_rgba(22,74,50,0.09)] aspect-[4/3] bg-[#F8EBD0]/35 group">
                      <img
                        src={room.image}
                        alt={room.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF7]/95 border border-[#D99A20]/45 px-3.5 py-1.5 text-xs font-semibold text-[#164A32] shadow-sm">
                        <Users className="w-3.5 h-3.5 text-[#43834B]" />
                        <span>For {room.capacityLabel}</span>
                      </div>
                    </div>
                  </Reveal>

                  <Reveal
                    variant={imageLeft ? 'slideRight' : 'slideLeft'}
                    delay={0.1}
                    className={`lg:col-span-6 ${
                      imageLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B77912] mb-2">
                      Thulasi Holidays 0{idx + 1}
                    </p>
                    <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#164A32] leading-tight">
                      {room.name}
                    </h2>

                    <div className="gold-rule-left w-24 my-5" />

                    <div className="flex flex-wrap items-center gap-4 mb-6">
                      <div className="rounded-2xl bg-[#FBF5E9] border border-[#D99A20]/35 px-5 py-3">
                        <span className="text-[11px] font-semibold tracking-wider uppercase text-[#4C5A51] block">
                          Tariff
                        </span>
                        <span className="font-numerals text-2xl sm:text-[1.7rem] font-semibold text-[#9A650A]">
                          {room.priceFormatted}
                        </span>
                        <span className="text-xs text-[#4C5A51] ml-1">
                          per night
                        </span>
                      </div>

                      <div className="rounded-2xl bg-[#E8F1E7]/75 border border-[#43834B]/25 px-5 py-3">
                        <span className="text-[11px] font-semibold tracking-wider uppercase text-[#4C5A51] block">
                          Capacity
                        </span>
                        <span className="font-numerals text-2xl sm:text-[1.7rem] font-semibold text-[#164A32]">
                          {room.capacity}
                        </span>
                        <span className="text-xs text-[#4C5A51] ml-1">
                          Persons
                        </span>
                      </div>

                      <div className="rounded-2xl bg-[#E8F1E7]/90 border border-[#2F7A3E]/35 px-5 py-3 flex flex-col justify-center">
                        <span className="text-[11px] font-semibold tracking-wider uppercase text-[#4C5A51] block">
                          Food
                        </span>
                        <span className="inline-flex items-center gap-2 mt-0.5">
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-[1.5px] border-[#1F7A36]"
                          >
                            <span className="w-2 h-2 rounded-full bg-[#1F7A36]" />
                          </span>
                          <span className="font-sans text-lg sm:text-[1.2rem] font-bold text-[#164A32] leading-tight">
                            Veg Only
                          </span>
                        </span>
                      </div>
                    </div>

                    <p className="text-[15px] sm:text-base text-[#3D4A42] leading-relaxed mb-8">
                      {room.detailDescription}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={buildRoomWhatsAppUrl(
                          `Thulasi Holidays – ${room.name} (${room.capacityLabel})`,
                          room.priceFormatted
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#164A32] text-[#FFFDF7] border border-[#164A32] px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-[#1e5c3f] hover:border-[#D99A20] shadow-sm transition-all"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-[#F4D58A]" />
                        <span>Book Now</span>
                      </a>
                      <a
                        href={`tel:+91${SITE.phoneRaw}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFFFFF] text-[#164A32] border border-[#D99A20]/50 px-6 py-3.5 text-sm font-medium hover:bg-[#FBF5E9] transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#43834B]" />
                        <span>Call to Enquire</span>
                      </a>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>

          {/* Thulasi Holidays Tariff Comparison Table */}
          <div className="max-w-5xl mx-auto mt-20">
            <Reveal
              variant="zoomSoft"
              className="bg-[#FFFFFF] rounded-3xl border border-[#D99A20]/35 overflow-hidden shadow-[0_12px_36px_rgba(22,74,50,0.06)]"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="bg-[#E8F1E7]/75 border-b border-[#D99A20]/30">
                      <th className="py-4 px-6 font-serif text-lg font-semibold text-[#164A32]">
                        Thulasi Holidays
                      </th>
                      <th className="py-4 px-6 font-serif text-lg font-semibold text-[#164A32]">
                        Capacity
                      </th>
                      <th className="py-4 px-6 font-serif text-lg font-semibold text-[#164A32]">
                        Tariff / Night
                      </th>
                      <th className="py-4 px-6 font-serif text-lg font-semibold text-[#164A32] text-right">
                        Enquiry
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {HOLIDAY_ROOMS.map((room, idx) => (
                      <tr
                        key={room.id}
                        className={`border-b border-[#D99A20]/15 last:border-b-0 ${
                          idx % 2 === 1 ? 'bg-[#FFFDF7]' : 'bg-[#FFFFFF]'
                        }`}
                      >
                        <td className="py-5 px-6 font-serif text-xl font-semibold text-[#164A32]">
                          {room.name}
                        </td>
                        <td className="py-5 px-6 text-sm text-[#3D4A42]">
                          For {room.capacityLabel}
                        </td>
                        <td className="py-5 px-6 font-numerals text-lg font-semibold text-[#9A650A]">
                          {room.priceFormatted}
                        </td>
                        <td className="py-5 px-6 text-right">
                          <a
                            href={buildRoomWhatsAppUrl(
                              `Thulasi Holidays – ${room.name} (${room.capacityLabel})`,
                              room.priceFormatted
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#164A32] text-[#FFFDF7] px-4 py-2 text-xs font-medium hover:bg-[#1e5c3f] transition-colors"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5 text-[#F4D58A]" />
                            <span>Book Now</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

