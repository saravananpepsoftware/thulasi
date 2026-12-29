import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Sparkles, HeartHandshake, Trees, Home as HomeIcon, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import WhatsAppButton from '../components/WhatsAppButton';
import HeritageBackground from '../components/HeritageBackground';

const EDITORIAL_SECTIONS = [
  {
    eyebrow: 'Our Story',
    title: 'Hospitality Rooted in Simplicity',
    body: 'Thulasi Residency is a welcoming accommodation designed for guests who appreciate peaceful surroundings, cleanliness and homely comfort. Built around the idea of simple village living, we offer neat private accommodation, complimentary breakfast (veg only) and reliable Wi-Fi.',
    image: '/images/property/property-courtyard.jpg',
    alt: 'Peaceful sit-out verandah at Thulasi Residency',
    icon: HomeIcon,
  },
  {
    eyebrow: 'Our Hospitality',
    title: 'Three Years of Warm Care',
    body: 'With three years of warm homestay hospitality, our focus remains on making every guest feel comfortable, relaxed and at home. From your arrival in Mannargudi to your departure, we welcome you with sincerity and quiet warmth.',
    image: '/images/property/property-hospitality.jpg',
    alt: 'Spacious warm dining hall at Thulasi Residency',
    icon: HeartHandshake,
  },
  {
    eyebrow: 'Cleanliness',
    title: 'Our Commitment to Cleanliness',
    body: 'Every room at Thulasi Residency is maintained with thoughtful care so that guests step into a spotless, fresh and calming space. Clean linens, tidy interiors and peaceful ambience form the heart of every stay.',
    image: '/images/gallery/gallery-veena.jpg',
    alt: 'Traditional veena and brass decor at Thulasi Residency',
    icon: Sparkles,
  },
  {
    eyebrow: 'Surroundings',
    title: 'Peaceful Village Living',
    body: 'Set in the quiet neighbourhood of Aathinath Nagar in Mannargudi, Thulasi Residency offers a gentle pause from hurried schedules. Step outside to fresh morning air and the calm rhythm of village life in Tamil Nadu.',
    image: '/images/property/swimming-pool.jpg',
    alt: 'Swimming pool surrounded by green trees and gardens at Thulasi Residency',
    icon: Trees,
  },
  {
    eyebrow: 'Rest & Ease',
    title: 'Guest Comfort',
    body: 'With neat private accommodation, complimentary breakfast (veg only), and reliable Wi-Fi, guests enjoy the simple essentials that make both short visits and longer stays effortless and restful.',
    image: '/images/gallery/gallery-lounge.jpg',
    alt: 'Welcoming reception and living lounge at Thulasi Residency',
    icon: Leaf,
  },
];

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about Thulasi Residency in Mannargudi — three years of warm village homestay hospitality, spotless private rooms, and simple living."
      />

      {/* Page Hero with full uncut verandah banner */}
      <section className="relative w-full bg-[#FFFDF7] overflow-hidden">
        <motion.img
          src="/images/property/about-hero.jpg"
          alt="Warm wooden verandah ceiling and hanging lanterns at Thulasi Residency"
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none block w-full h-auto min-h-[260px] object-cover md:object-fill"
        />
        {/* Gentle ivory veil only on smaller screens for guaranteed readability */}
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
              About Thulasi Residency
            </motion.p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.55rem] font-medium text-[#164A32] leading-[1.08] tracking-tight">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Hospitality Rooted
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                in Simplicity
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
              Your peaceful village escape in Mannargudi.
            </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Story Lead */}
      <section className="py-16 lg:py-24 bg-[#FFFDF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal variant="blurFade">
            <p className="font-serif text-2xl sm:text-3xl text-[#164A32] leading-relaxed italic">
              &ldquo;Thulasi Residency is a welcoming accommodation designed for
              guests who appreciate peaceful surroundings, cleanliness and
              homely comfort.&rdquo;
            </p>
            <p className="mt-6 text-[15px] sm:text-base text-[#3D4A42] leading-relaxed max-w-2xl mx-auto">
              Built around the idea of simple village living, we offer neat
              private accommodation, complimentary breakfast (veg only) and reliable Wi-Fi.
              With three years of warm homestay hospitality, our focus remains on
              making every guest feel comfortable, relaxed and at home.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Alternating Editorial Sections */}
      <section className="relative pb-20 lg:pb-28 bg-heritage-pattern overflow-hidden">
        <HeritageBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-24 pt-6">
          {EDITORIAL_SECTIONS.map((item, idx) => {
            const Icon = item.icon;
            const imageLeft = idx % 2 === 0;
            return (
              <div
                key={item.eyebrow}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <Reveal
                  variant={imageLeft ? 'clipReveal' : 'zoomSoft'}
                  className={`lg:col-span-6 ${
                    imageLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="rounded-3xl overflow-hidden border border-[#D99A20]/30 shadow-[0_16px_44px_rgba(22,74,50,0.08)] aspect-[4/3] bg-[#F8EBD0]/35">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Reveal>

                <Reveal
                  variant={imageLeft ? 'slideRight' : 'slideLeft'}
                  delay={0.1}
                  className={`lg:col-span-6 ${
                    imageLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F1E7] border border-[#43834B]/20 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-[#164A32]" strokeWidth={1.6} />
                  </div>
                  <SectionHeading
                    eyebrow={item.eyebrow}
                    title={item.title}
                    align="left"
                  />
                  <p className="mt-5 text-[15px] sm:text-base text-[#3D4A42] leading-relaxed">
                    {item.body}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-[#FFFBF3] to-[#FBF5E9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Visit Us"
            title="Plan Your Peaceful Stay"
            description="Explore our comfortable rooms and reach out directly to reserve your visit in Mannargudi."
            className="mb-8"
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/rooms"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FFFFFF] text-[#164A32] border border-[#D99A20]/50 px-7 py-3.5 text-sm font-medium hover:bg-[#E8F1E7] transition-colors"
            >
              <span>Explore Our Rooms</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <WhatsAppButton
              label="Book Through WhatsApp"
              size="lg"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
}

