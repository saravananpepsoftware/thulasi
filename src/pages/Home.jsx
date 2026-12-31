import { Link } from 'react-router-dom';
import {
  Sparkles,
  Coffee,
  Wifi,
  Trees,
  ShieldCheck,
  HeartHandshake,
  MapPin,
  Phone,
  ArrowRight,
  Leaf,
  Navigation,
  BedDouble,
  Snowflake,
  Utensils,
  Laptop,
  AirVent,
  Users,
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import RoomCard from '../components/RoomCard';
import Reveal, { GoldLineReveal } from '../components/Reveal';
import WhatsAppButton from '../components/WhatsAppButton';
import PageMeta from '../components/PageMeta';
import HeritageBackground from '../components/HeritageBackground';
import { ROOMS, HOLIDAY_ROOMS } from '../data/rooms';
import { GALLERY_IMAGES } from '../data/gallery';
import { SITE } from '../data/site';

const ICON_MAP = {
  Sparkles,
  Coffee,
  Wifi,
  Trees,
  ShieldCheck,
  HeartHandshake,
};

export default function Home() {
  const previewImages = GALLERY_IMAGES.filter((img) => img.featured).slice(0, 7);

  return (
    <>
      <PageMeta
        title="Peaceful Village Stay in Mannargudi"
        description="Experience peaceful village hospitality at Thulasi Residency, Mannargudi, Tamil Nadu. Spotless AC rooms, complimentary breakfast (veg only), reliable Wi-Fi, and warm homestay care."
      />

      {/* Section 1: Hero */}
      <Hero />

      {/* Section 2: Introduction */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#FFFDF7] via-[#FCF9F0] to-[#F9F4E8] overflow-hidden">
        {/* Soft blurred background Thulasi silhouettes */}
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-12 -left-10 w-64 sm:w-80 opacity-20 blur-[3px] rotate-[165deg] -scale-x-100"
        />
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-16 left-[24%] w-72 opacity-15 blur-[3.5px] -rotate-[12deg]"
        />
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-10 -right-14 w-64 opacity-20 blur-[3px] rotate-[28deg] -scale-x-100"
        />

        {/* Crisp top-right Thulasi branch */}
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-6 -right-8 sm:-top-8 sm:-right-10 w-60 sm:w-80 lg:w-[25rem] -rotate-[8deg] drop-shadow-[0_10px_18px_rgba(67,131,75,0.16)]"
        />

        {/* Soft bottom-left edge sprig */}
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute -bottom-8 -left-10 w-56 opacity-80 blur-[0.8px] rotate-[24deg] -scale-x-100"
        />

        {/* Graceful sage-green wave & golden curve sweeping bottom-right */}
        <svg
          viewBox="0 0 680 180"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 right-0 w-[62%] max-w-[680px] h-28 sm:h-36 lg:h-40"
        >
          <path
            d="M120 180 C 260 150, 390 135, 515 95 C 585 72, 640 50, 680 28 L 680 180 Z"
            fill="#E2EAD2"
            opacity="0.58"
          />
          <path
            d="M250 180 C 370 140, 480 96, 680 68 L 680 180 Z"
            fill="#D4E0BC"
            opacity="0.52"
          />
          <path
            d="M110 176 C 245 102, 345 142, 465 92 C 555 54, 625 48, 680 54"
            stroke="#D99A20"
            strokeWidth="1.4"
            strokeOpacity="0.65"
            fill="none"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-center">
            {/* Left: Softly rounded framed photo with asymmetric gold corner arcs & Thulasi sprig */}
            <Reveal variant="slideLeft" className="lg:col-span-6">
              <div className="relative mx-auto max-w-[600px]">
                {/* Top-left sweeping gold arc hugging the frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 -left-2.5 w-28 h-28 rounded-tl-[44px] border-t-[4px] border-l-[4px] border-[#D99A20] opacity-90"
                  style={{
                    maskImage:
                      'linear-gradient(135deg, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 78%)',
                    WebkitMaskImage:
                      'linear-gradient(135deg, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 78%)',
                  }}
                />
                {/* Bottom-right sweeping gold arc hugging the frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 w-32 h-32 rounded-br-[46px] border-b-[4px] border-r-[4px] border-[#D99A20] opacity-90"
                  style={{
                    maskImage:
                      'linear-gradient(315deg, rgba(0,0,0,1) 44%, rgba(0,0,0,0) 80%)',
                    WebkitMaskImage:
                      'linear-gradient(315deg, rgba(0,0,0,1) 44%, rgba(0,0,0,0) 80%)',
                  }}
                />

                {/* White rounded photo frame */}
                <div className="relative rounded-[36px] sm:rounded-[42px] overflow-hidden border-[6px] border-[#FFFFFF] bg-[#FFFFFF] shadow-[0_20px_54px_rgba(22,74,50,0.12)] aspect-[4/3]">
                  <img
                    src="/images/property/property-courtyard.jpg"
                    alt="Peaceful sit-out verandah with hanging lanterns at Thulasi Residency"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Thulasi leaves sprig overlapping bottom-left corner of the frame */}
                <img
                  src="/images/decor/thulasi-leaves.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-10 -left-10 sm:-bottom-12 sm:-left-12 w-44 sm:w-56 rotate-[18deg] -scale-x-100 drop-shadow-[0_8px_16px_rgba(22,74,50,0.2)]"
                />
              </div>
            </Reveal>

            {/* Right: Editorial content */}
            <Reveal variant="slideRight" delay={0.12} className="lg:col-span-6">
              {/* Eyebrow with gold lines on both sides */}
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-[1px] w-7 sm:w-9 bg-[#D99A20]" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#C28818]">
                  About Our Stay
                </span>
                <span className="h-[1px] w-7 sm:w-9 bg-[#D99A20]" />
              </div>

              {/* Serif heading */}
              <h2 className="font-serif text-4xl sm:text-[2.85rem] xl:text-[3.25rem] font-semibold text-[#164A32] leading-[1.08] tracking-tight">
                Discover the Beauty of Simple Living
              </h2>

              {/* Centered-left hairline gold divider with green leaf */}
              <div className="flex items-center gap-3 my-4">
                <span className="h-[1px] w-14 sm:w-16 bg-gradient-to-r from-[#D99A20]/20 to-[#D99A20]" />
                <Leaf
                  className="w-5 h-5 text-[#4E8B3D] fill-[#82B74B]/35 -rotate-12 shrink-0"
                  strokeWidth={1.6}
                />
                <span className="h-[1px] w-24 sm:w-28 bg-gradient-to-r from-[#D99A20] to-[#D99A20]/10" />
              </div>

              <p className="text-[15px] sm:text-[15.5px] text-[#3D4A42] leading-[1.7] max-w-xl">
                Slow down and experience peaceful village comfort at Thulasi
                Residency. Enjoy a welcoming atmosphere, neat private
                accommodation and genuine hospitality designed to make every
                stay memorable.
              </p>

              {/* 2×2 soft cream pill highlight cards */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-xl">
                {[
                  { label: 'Neat Private Accommodation', icon: BedDouble },
                  { label: 'Peaceful Village Atmosphere', icon: Trees },
                  { label: 'Complimentary Breakfast (Veg Only)', icon: Coffee },
                  { label: 'Reliable Wi-Fi Access', icon: Wifi },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3.5 rounded-[18px] bg-[#FDF7EA] border border-[#E6C57D] px-4 py-3.5 shadow-[0_6px_18px_rgba(217,154,32,0.08)] hover:border-[#D99A20] hover:shadow-[0_10px_24px_rgba(22,74,50,0.09)] transition-all duration-300"
                    >
                      <div className="w-9 h-9 rounded-xl bg-transparent flex items-center justify-center shrink-0">
                        <Icon
                          className="w-6 h-6 text-[#3E7A3E]"
                          strokeWidth={1.7}
                        />
                      </div>
                      <span className="text-[14px] font-semibold text-[#164A32] leading-snug">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Read Our Story CTA with golden underline bar */}
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex flex-col items-start group"
                >
                  <span className="inline-flex items-center gap-2.5 text-[16px] font-bold tracking-wide text-[#164A32] group-hover:text-[#B77912] transition-colors">
                    <span>Read Our Story</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1.5 h-[3px] w-full rounded-full bg-gradient-to-r from-[#D99A20] via-[#E5BA55] to-transparent" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>


      </section>

      {/* Section 3: Our Rooms */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-[#FFFCF3] via-[#FCF8EC] to-[#F6F1DF] overflow-hidden">
        {/* Top-left soft blurred palm leaf silhouette */}
        <img
          src="/images/decor/palm-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-10 -left-14 w-64 sm:w-80 lg:w-[24rem] -scale-x-100 opacity-45 blur-[3px]"
        />

        {/* Top-right crisp overhanging palm leaves */}
        <img
          src="/images/decor/palm-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-6 -right-8 sm:-top-8 sm:-right-10 w-60 sm:w-80 lg:w-[25rem] drop-shadow-[0_8px_16px_rgba(67,131,75,0.14)]"
        />

        {/* Left sweeping gold decorative curve */}
        <svg
          viewBox="0 0 260 320"
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute left-0 top-20 w-52 h-64 opacity-70"
          fill="none"
        >
          <path
            d="M0 190 C 60 110, 120 120, 190 70 C 225 45, 240 20, 252 0"
            stroke="#DFB358"
            strokeWidth="1.4"
            strokeOpacity="0.65"
          />
        </svg>

        {/* Bottom-left crisp floral leaves sprig */}
        <img
          src="/images/decor/floral-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-4 -left-6 sm:-bottom-6 sm:-left-8 w-36 sm:w-48 lg:w-56 drop-shadow-[0_10px_20px_rgba(22,74,50,0.15)] z-20"
        />

        {/* Bottom-right subtle golden lotus line art */}
        <svg
          viewBox="0 0 120 100"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute bottom-10 right-4 lg:right-8 w-24 lg:w-28 opacity-45 z-10"
        >
          <path
            d="M60 88 C 60 64, 48 38, 60 18 C 72 38, 60 64, 60 88 Z"
            stroke="#D9A842"
            strokeWidth="1.2"
          />
          <path
            d="M60 88 C 44 74, 28 52, 34 30 C 48 40, 56 62, 60 88 Z"
            stroke="#D9A842"
            strokeWidth="1.2"
          />
          <path
            d="M60 88 C 76 74, 92 52, 86 30 C 72 40, 64 62, 60 88 Z"
            stroke="#D9A842"
            strokeWidth="1.2"
          />
          <path
            d="M60 88 C 36 86, 16 70, 14 48 C 32 52, 48 68, 60 88 Z"
            stroke="#D9A842"
            strokeWidth="1.1"
          />
          <path
            d="M60 88 C 84 86, 104 70, 106 48 C 88 52, 72 68, 60 88 Z"
            stroke="#D9A842"
            strokeWidth="1.1"
          />
        </svg>

        {/* Bottom full-width organic sage-green waves with fine golden curve */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 inset-x-0 w-full h-24 sm:h-32 lg:h-36"
        >
          <path
            d="M0 78 C 190 48, 330 135, 560 120 C 810 104, 1060 128, 1280 56 C 1355 32, 1405 34, 1440 44 L 1440 160 L 0 160 Z"
            fill="#E3EBD1"
            opacity="0.7"
          />
          <path
            d="M0 112 C 210 72, 410 142, 690 128 C 960 114, 1180 62, 1440 88 L 1440 160 L 0 160 Z"
            fill="#D3DFBF"
            opacity="0.6"
          />
          <path
            d="M110 78 C 260 66, 360 124, 495 160"
            stroke="#D9A842"
            strokeWidth="1.3"
            strokeOpacity="0.6"
            fill="none"
          />
          <path
            d="M1070 160 C 1170 98, 1285 48, 1440 50"
            stroke="#D9A842"
            strokeWidth="1.3"
            strokeOpacity="0.65"
            fill="none"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-3 mb-2.5">
              <span className="h-[1px] w-8 sm:w-10 bg-[#D99A20]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#C28818]">
                Accommodations
              </span>
              <span className="h-[1px] w-8 sm:w-10 bg-[#D99A20]" />
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[#10442C] leading-[1.08] tracking-tight">
              Thulasi Residency
            </h2>

            <div className="flex items-center justify-center gap-3 my-4">
              <span className="h-[1px] w-16 sm:w-20 bg-gradient-to-r from-transparent to-[#D99A20]" />
              <Leaf
                className="w-5 h-5 text-[#3F7E3D] fill-[#7BB347]/40 -rotate-12 shrink-0"
                strokeWidth={1.6}
              />
              <span className="h-[1px] w-16 sm:w-20 bg-gradient-to-l from-transparent to-[#D99A20]" />
            </div>

            <p className="text-[15px] sm:text-base text-[#2E3C34] font-medium">
              Comfortable rooms for every stay. Find your perfect space to relax
              and unwind.
            </p>

            {/* 4 slim amenity pill badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
              {[
                { label: 'Spotless Rooms', icon: BedDouble },
                { label: 'Air-Conditioned', icon: Snowflake },
                { label: 'Wi-Fi Access', icon: Wifi },
                { label: 'Complimentary Breakfast (Veg Only)', icon: Coffee },
              ].map((pill) => {
                const Icon = pill.icon;
                return (
                  <span
                    key={pill.label}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFFCF4]/95 border border-[#DFC079] px-4 py-1.5 text-[12.5px] sm:text-[13px] font-semibold text-[#164A32] shadow-[0_4px_12px_rgba(217,154,32,0.08)]"
                  >
                    <Icon className="w-4 h-4 text-[#3F7E3D]" strokeWidth={1.8} />
                    <span>{pill.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Room Cards — centered symmetrically when 2 rooms, 3-col otherwise */}
          <div
            className={`grid gap-6 lg:gap-8 ${
              ROOMS.length === 2
                ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                : ROOMS.length === 1
                ? 'grid-cols-1 max-w-md mx-auto'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {ROOMS.map((room, idx) => (
              <RoomCard key={room.id} room={room} index={idx} />
            ))}
          </div>

          {/* Bottom Centered CTA flanked by golden hairlines */}
          <div className="mt-12 flex items-center justify-center gap-4 sm:gap-6">
            <span className="hidden sm:block h-[1.5px] w-20 bg-gradient-to-r from-transparent to-[#D99A20]" />
            <Link
              to="/rooms"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#10442C] text-[#FFFDF7] border border-[#DFB968]/80 px-8 py-3.5 text-sm font-semibold tracking-wide hover:bg-[#19573a] hover:border-[#D99A20] shadow-[0_10px_26px_rgba(16,68,44,0.22)] transition-all duration-300"
            >
              <span>View Rooms & Tariff Comparison</span>
              <ArrowRight className="w-4 h-4 text-[#F4D58A]" />
            </Link>
            <span className="hidden sm:block h-[1.5px] w-20 bg-gradient-to-l from-transparent to-[#D99A20]" />
          </div>
        </div>


      </section>

      {/* Section 3B: Thulasi Holidays */}
      <section className="relative py-20 lg:py-28 bg-heritage-pattern overflow-hidden">
        <HeritageBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-3 mb-2.5">
              <span className="h-[1px] w-8 sm:w-10 bg-[#D99A20]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#C28818]">
                Holiday Stays
              </span>
              <span className="h-[1px] w-8 sm:w-10 bg-[#D99A20]" />
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[#10442C] leading-[1.08] tracking-tight">
              Thulasi Holidays
            </h2>

            <div className="flex items-center justify-center gap-3 my-4">
              <span className="h-[1px] w-16 sm:w-20 bg-gradient-to-r from-transparent to-[#D99A20]" />
              <Leaf
                className="w-5 h-5 text-[#3F7E3D] fill-[#7BB347]/40 -rotate-12 shrink-0"
                strokeWidth={1.6}
              />
              <span className="h-[1px] w-16 sm:w-20 bg-gradient-to-l from-transparent to-[#D99A20]" />
            </div>

            <p className="text-[15px] sm:text-base text-[#2E3C34] font-medium">
              Private suites and full cottage stays for couples, families, and
              groups.
            </p>

            {/* 3 slim highlight pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
              {[
                { label: 'Couples & Families', icon: Users },
                { label: 'Full Cottage Stay', icon: Trees },
                { label: 'Veg Only', icon: Coffee },
              ].map((pill) => {
                const Icon = pill.icon;
                return (
                  <span
                    key={pill.label}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFFCF4]/95 border border-[#DFC079] px-4 py-1.5 text-[12.5px] sm:text-[13px] font-semibold text-[#164A32] shadow-[0_4px_12px_rgba(217,154,32,0.08)]"
                  >
                    <Icon className="w-4 h-4 text-[#3F7E3D]" strokeWidth={1.8} />
                    <span>{pill.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {HOLIDAY_ROOMS.map((room, idx) => (
              <RoomCard
                key={room.id}
                room={room}
                index={idx}
                propertyName="Thulasi Holidays"
              />
            ))}
          </div>

          <div className="mt-12 flex items-center justify-center gap-4 sm:gap-6">
            <span className="hidden sm:block h-[1.5px] w-20 bg-gradient-to-r from-transparent to-[#D99A20]" />
            <Link
              to="/rooms#holiday-suit-room"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FFFFFF] text-[#10442C] border border-[#D99A20]/60 px-8 py-3.5 text-sm font-semibold tracking-wide hover:bg-[#10442C] hover:text-[#FFFDF7] hover:border-[#10442C] shadow-[0_8px_22px_rgba(22,74,50,0.1)] transition-all duration-300"
            >
              <span>Explore Thulasi Holidays</span>
              <ArrowRight className="w-4 h-4 text-[#B77912]" />
            </Link>
            <span className="hidden sm:block h-[1.5px] w-20 bg-gradient-to-l from-transparent to-[#D99A20]" />
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose Us? */}
      <section className="relative pt-20 lg:pt-24 pb-0 bg-gradient-to-b from-[#FAF5EC] via-[#FBF5EA] to-[#FDF1DA] overflow-hidden">
        {/* Top-right sweeping soft cream wave & fine golden curve */}
        <svg
          viewBox="0 0 420 180"
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute top-0 right-0 w-72 lg:w-[26rem] h-auto"
          fill="none"
        >
          <path
            d="M45 0 C 95 75, 225 130, 420 72 L 420 0 Z"
            fill="#EFE5D2"
            opacity="0.7"
          />
          <path
            d="M0 0 C 92 98, 232 146, 420 82"
            stroke="#CE9524"
            strokeWidth="1.8"
            strokeOpacity="0.85"
          />
        </svg>

        {/* Subtle botanical leaf peeking from far top-right */}
        <img
          src="/images/decor/palm-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute top-2 -right-24 w-44 rotate-[18deg] opacity-85"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Left-aligned Editorial Heading */}
          <div className="max-w-3xl mb-11">
            <div className="inline-flex items-center gap-3 mb-2.5">
              <span className="h-[1px] w-8 bg-[#C88E1F]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#1D3226]">
                Why Choose Us
              </span>
              <span className="h-[1px] w-14 sm:w-16 bg-gradient-to-r from-[#C88E1F] to-transparent" />
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#14261B] leading-[1.08] tracking-tight">
              Experience Comfort,{' '}
              <span className="relative inline-block italic font-semibold text-[#8E5B08]">
                Naturally
                <svg
                  viewBox="0 0 220 14"
                  aria-hidden="true"
                  className="absolute left-0 -bottom-1.5 w-full h-3"
                  fill="none"
                >
                  <path
                    d="M4 9 C 65 2, 155 12, 216 4"
                    stroke="#C88E1F"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-[#2D3B32] font-medium">
              Thoughtful essentials paired with warm, peaceful village
              hospitality in Mannargudi.
            </p>
          </div>

          {/* 3×2 Feature Cards matching reference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {[
              {
                title: '10 Spotless AC Rooms',
                description:
                  'Clean, air-conditioned spaces prepared with care for every guest.',
                icon: BedDouble,
                accentColor: 'border-b-[#164A32]/85 border-r-[#164A32]/85',
                topAccent: 'border-t-[#C88E1F]/55 border-l-[#C88E1F]/55',
                visualType: 'icon',
                visualIcon: AirVent,
              },
              {
                title: 'Complimentary Breakfast (Veg Only)',
                description:
                  'Start your morning refreshed with a warm, homely pure veg breakfast.',
                icon: Utensils,
                accentColor: 'border-b-[#C88E1F]/85 border-r-[#C88E1F]/85',
                topAccent: 'border-t-[#164A32]/45 border-l-[#164A32]/45',
                visualType: 'photo',
                visualSrc: '/images/property/property-hospitality.jpg',
              },
              {
                title: 'Reliable Wi-Fi',
                description:
                  'Stay connected comfortably throughout your peaceful visit.',
                icon: Wifi,
                accentColor: 'border-b-[#C88E1F]/85 border-r-[#C88E1F]/85',
                topAccent: 'border-t-[#164A32]/45 border-l-[#164A32]/45',
                visualType: 'icon',
                visualIcon: Laptop,
              },
              {
                title: 'Peaceful Village Setting',
                description:
                  'Quiet surroundings in Mannargudi away from city bustle.',
                icon: Trees,
                accentColor: 'border-b-[#C88E1F]/85 border-r-[#C88E1F]/85',
                topAccent: 'border-t-[#164A32]/45 border-l-[#164A32]/45',
                visualType: 'photo',
                visualSrc: '/images/gallery/gallery-garden-day.jpg',
              },
              {
                title: 'Private Accommodation',
                description:
                  'Neat, private rooms designed for restful and quiet stays.',
                icon: ShieldCheck,
                accentColor: 'border-b-[#C88E1F]/85 border-r-[#C88E1F]/85',
                topAccent: 'border-t-[#164A32]/45 border-l-[#164A32]/45',
                visualType: 'photo',
                visualSrc: '/images/rooms/room-deluxe.jpg',
              },
              {
                title: 'Warm Hospitality',
                description:
                  'Welcoming care rooted in three years of homestay hospitality.',
                icon: HeartHandshake,
                accentColor: 'border-b-[#164A32]/85 border-r-[#164A32]/85',
                topAccent: 'border-t-[#C88E1F]/55 border-l-[#C88E1F]/55',
                visualType: 'photo',
                visualSrc: '/images/gallery/gallery-veena.jpg',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              const VisualIcon = item.visualIcon;
              return (
                <Reveal
                  key={item.title}
                  variant="blurFade"
                  delay={idx * 0.07}
                  className="group relative overflow-hidden rounded-[22px] bg-[#FFFCF7]/95 backdrop-blur-[2px] border border-[#E6D4B2]/80 shadow-[0_12px_30px_rgba(22,74,50,0.08)] hover:shadow-[0_18px_40px_rgba(22,74,50,0.13)] transition-all duration-300 min-h-[158px] flex"
                >
                  {/* Subtle curved corner border accents */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 left-0 w-10 h-10 rounded-tl-[22px] border-t-2 border-l-2 ${item.topAccent}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 right-0 w-11 h-11 rounded-br-[22px] border-b-[3px] border-r-[3px] ${item.accentColor}`}
                  />

                  {/* Right faded visual accent */}
                  {item.visualType === 'photo' ? (
                    <div className="pointer-events-none select-none absolute inset-y-0 right-0 w-[44%] overflow-hidden">
                      <img
                        src={item.visualSrc}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,252,247,1) 0%, rgba(255,252,247,0.72) 28%, rgba(255,252,247,0.08) 100%)',
                        }}
                      />
                    </div>
                  ) : (
                    <div className="pointer-events-none select-none absolute right-3 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center opacity-25 text-[#6D6555]">
                      <VisualIcon className="w-20 h-20" strokeWidth={1.3} />
                    </div>
                  )}

                  {/* Left content */}
                  <div className="relative z-10 p-5 sm:p-6 pr-20 sm:pr-24 flex flex-col justify-between w-full">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#FCE9BE] border border-[#E5C170]/60 flex items-center justify-center shrink-0">
                        <Icon
                          className="w-5 h-5 text-[#2F3E1E]"
                          strokeWidth={1.85}
                        />
                      </div>
                      <h3 className="font-serif text-[1.45rem] font-bold text-[#14261B] leading-[1.12] pt-0.5">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-3.5 text-[13px] text-[#35433B] leading-snug max-w-[14rem]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Full-width uncut panoramic village sunset & cottage flowing cleanly edge-to-edge */}
        <div className="relative z-0 -mt-4 sm:-mt-12 lg:-mt-20 xl:-mt-28 w-full overflow-hidden">
          {/* Peaceful animated flock of birds gliding across the golden sky */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-[6%] h-[42%] z-10 overflow-hidden"
          >
            {[
              { top: '34%', size: 30, duration: '24s', delay: '-2s', flap: '0.88s' },
              { top: '24%', size: 22, duration: '28s', delay: '-6s', flap: '0.78s' },
              { top: '42%', size: 24, duration: '26s', delay: '-11s', flap: '0.96s' },
              { top: '18%', size: 17, duration: '31s', delay: '-16s', flap: '0.72s' },
              { top: '30%', size: 19, duration: '29s', delay: '-21s', flap: '0.84s' },
            ].map((bird, idx) => (
              <div
                key={idx}
                className="bird-flight"
                style={{
                  top: bird.top,
                  '--flight-duration': bird.duration,
                  '--flight-delay': bird.delay,
                  '--flap-duration': bird.flap,
                }}
              >
                <svg
                  width={bird.size}
                  height={bird.size * 0.6}
                  viewBox="0 0 48 28"
                  fill="none"
                >
                  <path
                    className="bird-wing-l"
                    d="M24 14 C 19 8, 11 7, 3 11 C 10 11, 17 13, 24 16 Z"
                    fill="#3B3529"
                  />
                  <path
                    className="bird-wing-r"
                    d="M24 14 C 29 8, 37 7, 45 11 C 38 11, 31 13, 24 16 Z"
                    fill="#3B3529"
                  />
                  <ellipse cx="24" cy="15" rx="2.4" ry="1.4" fill="#2E2920" />
                </svg>
              </div>
            ))}
          </div>

          <img
            src="/images/decor/village-sunset.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none block w-[104%] max-w-none -ml-[2%] h-auto"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#E8F1E7]/65 to-transparent"
          />
        </div>
      </section>

      {/* Section 5: Our Hospitality */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-[#E8F1E7]/55 via-[#EFF5ED]/55 to-[#FFFDF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal variant="slideLeft" className="lg:col-span-6 order-2 lg:order-1">
              <SectionHeading
                eyebrow="Our Hospitality"
                title="Three Years of Warm Hospitality"
                align="left"
              />
              <p className="mt-6 text-[15px] sm:text-base text-[#2B3E33] leading-relaxed">
                With three years of warm homestay hospitality, we welcome every
                guest with care, comfort and a peaceful village atmosphere.
              </p>
              <p className="mt-4 text-[15px] sm:text-base text-[#3D4A42] leading-relaxed">
                Whether you are visiting Mannargudi for family gatherings,
                temple visits, or a quiet pause from routine life, our doors are
                open with spotless rooms and sincere attention to your comfort.
              </p>
              <div className="mt-8 flex items-center gap-6">
                <div className="rounded-2xl bg-[#FFFDF7] border border-[#D99A20]/40 px-6 py-4 shadow-sm">
                  <span className="font-numerals text-3xl sm:text-4xl font-semibold text-[#9A650A] block leading-none">
                    3+
                  </span>
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#164A32] mt-1.5 block">
                    Years of Hospitality
                  </span>
                </div>
                <div className="rounded-2xl bg-[#FFFDF7] border border-[#D99A20]/40 px-6 py-4 shadow-sm">
                  <span className="font-numerals text-3xl sm:text-4xl font-semibold text-[#164A32] block leading-none">
                    10
                  </span>
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#43834B] mt-1.5 block">
                    Spotless AC Rooms
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal variant="clipReveal" delay={0.12} className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-3xl overflow-hidden border border-[#D99A20]/35 shadow-[0_18px_48px_rgba(22,74,50,0.1)] aspect-[4/3] bg-[#FFFDF7]">
                <img
                  src="/images/property/property-hospitality.jpg"
                  alt="Warm dining hall at Thulasi Residency in Mannargudi"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>


      </section>

      {/* Section 6: Gallery Preview */}
      <section className="py-20 lg:py-28 bg-[#FFFDF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Gallery Preview"
            title="A Glimpse of Thulasi Residency"
            description="Step inside our calm, sunlit spaces and serene Mannargudi surroundings."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[210px] sm:auto-rows-[230px]">
            {previewImages.map((img, idx) => {
              const spanClass =
                idx === 0
                  ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2'
                  : idx >= 5
                  ? 'sm:col-span-2 lg:col-span-2'
                  : '';
              return (
                <Reveal
                  key={img.id}
                  variant="clipReveal"
                  delay={idx * 0.06}
                  className={`group relative overflow-hidden rounded-2xl border border-[#D99A20]/25 bg-[#F8EBD0]/35 shadow-sm ${spanClass}`}
                >
                  <Link to="/gallery" className="block w-full h-full">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#164A32]/60 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F4D58A]">
                        {img.category}
                      </span>
                      <p className="font-serif text-xl text-[#FFFDF7] font-semibold leading-snug">
                        {img.title}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-[#164A32] text-[#FFFDF7] border border-[#D99A20]/50 px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-[#1e5c3f] transition-colors shadow-sm"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#F4D58A]" />
            </Link>
          </div>
        </div>


      </section>

      {/* Section 7: Location */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-[#FFFDF7] via-[#FCF6E9] to-[#FFFDF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal variant="slideLeft" className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Location"
                title="Find Your Peace in Mannargudi"
                align="left"
              />
              <div className="mt-6 rounded-2xl bg-[#FFFFFF] border border-[#D99A20]/30 p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E8F1E7] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#164A32]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#164A32]">
                      Thulasi Residency
                    </h3>
                    <p className="text-sm text-[#3D4A42] leading-relaxed mt-1">
                      Aathinath Nagar, Mannargudi, Tamil Nadu.
                    </p>
                    <p className="text-xs text-[#59685E] leading-relaxed mt-2">
                      {SITE.addressLines.join(' ')}
                    </p>
                  </div>
                </div>

                <div className="gold-divider my-5" />

                <a
                  href={SITE.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D99A20] text-[#FFFDF7] px-6 py-3 text-sm font-medium hover:bg-[#B77912] transition-colors shadow-sm w-full sm:w-auto"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
              </div>
            </Reveal>

            <Reveal variant="zoomSoft" delay={0.12} className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden border border-[#D99A20]/35 shadow-[0_14px_40px_rgba(22,74,50,0.08)] bg-[#FFFFFF] aspect-[16/10]">
                <iframe
                  title="Thulasi Residency Location Map"
                  src={SITE.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>


      </section>

      {/* Section 8: Final CTA */}
      <section className="py-20 lg:py-24 bg-[#FFFDF7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="blurFade" className="rounded-3xl bg-[#F8EBD0]/55 border border-[#D99A20]/45 px-6 sm:px-12 py-14 sm:py-16 text-center shadow-[0_16px_50px_rgba(22,74,50,0.06)]">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#B77912] mb-3">
              Warm Welcome Awaits
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#164A32] leading-tight">
              Your Peaceful Stay Awaits
            </h2>
            <GoldLineReveal className="max-w-[140px] mx-auto my-5" />
            <p className="text-[15px] sm:text-base text-[#3D4A42] max-w-xl mx-auto mb-8">
              Make your next visit to Mannargudi comfortable and memorable.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={`tel:+91${SITE.phoneRaw}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FFFFFF] text-[#164A32] border border-[#164A32]/35 px-7 py-3.5 text-sm font-medium hover:bg-[#E8F1E7] hover:border-[#164A32] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#43834B]" />
                <span>Call Now</span>
              </a>
              <WhatsAppButton
                label="Book Through WhatsApp"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

