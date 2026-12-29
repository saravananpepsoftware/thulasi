import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone, Leaf } from 'lucide-react';
import { SITE } from '../data/site';

const HERO_SLIDES = [
  {
    badge: 'Welcome to Thulasi Residency',
    title: 'A Peaceful Village Escape, Built Like Home.',
    description:
      'Experience the warmth of village hospitality with spotless rooms, peaceful surroundings and thoughtful comforts. Your home away from home in Mannargudi.',
  },
  {
    badge: 'Feel Like Home',
    title: 'Spacious Living, Quietly Restful.',
    description:
      'Enjoy neat private accommodation, welcoming spaces and calm ambience thoughtfully prepared so every guest feels completely relaxed and at ease.',
  },
  {
    badge: 'Peaceful Surroundings',
    title: 'Slow Down in Village Serenity.',
    description:
      'Wake up to calm mornings in Aathinath Nagar, Mannargudi — surrounded by greenery, fresh air and a gentle pace away from city noise.',
  },
  {
    badge: 'Warm Hospitality',
    title: 'Spotless Rooms, Thoughtful Care.',
    description:
      'With spotless AC rooms, complimentary breakfast (veg only) and reliable Wi-Fi, we bring three years of warm homestay hospitality to every stay.',
  },
];

const SLIDE_INTERVAL_MS = 4500;

export default function Hero() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative w-full aspect-video sm:aspect-auto sm:min-h-[78vh] lg:min-h-[84vh] flex items-end sm:items-center overflow-hidden bg-[#164A32]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-width background video with gentle parallax and image poster fallback */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        >
          <source src="/images/VN20261222_132601.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Subtle bottom scrim on mobile so the video shines unobstructed */}
      <div
        className="absolute inset-0 sm:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(12,36,24,0.04) 0%, rgba(12,36,24,0.08) 65%, rgba(12,36,24,0.48) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 hidden sm:block lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,44,30,0.68) 0%, rgba(16,44,30,0.74) 55%, rgba(16,44,30,0.60) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(12,36,24,0.84) 0%, rgba(14,42,28,0.72) 38%, rgba(14,42,28,0.34) 62%, rgba(14,42,28,0.18) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-3 sm:py-20 lg:py-28">
        <div className="max-w-xl lg:max-w-[34rem] mx-auto sm:mx-0">
          {/* Animated slide content — hidden on mobile so video stays unobstructed */}
          <div className="hidden sm:flex min-h-[268px] lg:min-h-[296px] flex-col justify-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="h-[1.5px] w-8 bg-[#F4D58A]" />
                  <Leaf className="w-3.5 h-3.5 text-[#F4D58A]" />
                  <span className="text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#F4D58A]">
                    {currentSlide.badge}
                  </span>
                </div>

                <h1 className="font-serif text-[2.2rem] sm:text-5xl lg:text-[3.65rem] font-semibold text-[#FFFDF7] leading-[1.1] tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)]">
                  {currentSlide.title}
                </h1>

                {/* Small golden decorative divider */}
                <div className="flex items-center gap-3 my-5">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, delay: 0.1 }}
                    className="w-16 h-[2px] bg-gradient-to-r from-[#F4D58A] to-[#D99A20] origin-left"
                  />
                  <span className="w-2 h-2 rotate-45 border border-[#F4D58A] bg-[#D99A20]/60" />
                  <span className="w-8 h-[1px] bg-[#F4D58A]/70" />
                </div>

                <p className="text-[15px] sm:text-[17px] text-[#F8EBD0] leading-relaxed max-w-lg drop-shadow-[0_1px_6px_rgba(0,0,0,0.25)]">
                  {currentSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Static CTA buttons — compact side-by-side on mobile */}
          <div className="flex flex-row justify-center sm:justify-start gap-2.5 sm:gap-3.5 sm:mt-7">
            <Link
              to="/rooms"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#D99A20] text-[#FFFDF7] border border-[#F4D58A]/50 px-4 py-2 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-medium tracking-wide hover:bg-[#B77912] shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-all duration-300 whitespace-nowrap"
            >
              <span>Explore Our Rooms</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFFDF7]" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#0C3320]/65 sm:bg-[#FFFDF7]/15 backdrop-blur-sm text-[#FFFDF7] border border-[#FFFDF7]/55 px-4 py-2 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-medium tracking-wide hover:bg-[#FFFDF7] hover:text-[#164A32] transition-all duration-300 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F4D58A]" />
              <span>Contact Us</span>
            </Link>
          </div>

          {/* Slide indicators & location (tablet/desktop) */}
          <div className="hidden sm:flex mt-8 flex-wrap items-center gap-5">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Hero highlights"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.badge}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show slide: ${slide.badge}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-2 rounded-full transition-all duration-400 cursor-pointer ${
                      isActive
                        ? 'w-9 bg-[#F4D58A]'
                        : 'w-2.5 bg-[#FFFDF7]/45 hover:bg-[#FFFDF7]/75'
                    }`}
                  />
                );
              })}
            </div>

            <span className="hidden sm:inline-block h-3.5 w-[1px] bg-[#F4D58A]/50" />

            <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-[#F8EBD0]/90">
              {SITE.shortLocation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
