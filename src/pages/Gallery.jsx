import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import GalleryGrid from '../components/GalleryGrid';
import WhatsAppButton from '../components/WhatsAppButton';
import HeritageBackground from '../components/HeritageBackground';
import { GALLERY_IMAGES } from '../data/gallery';

export default function Gallery() {
  return (
    <>
      <PageMeta
        title="Gallery"
        description="Explore photographs of rooms, peaceful interiors, verandah, and serene surroundings at Thulasi Residency, Mannargudi."
      />

      {/* Page Hero with full uncut Gallery banner */}
      <section className="relative w-full bg-[#FFFDF7] overflow-hidden">
        <motion.img
          src="/images/property/gallery-hero.jpg"
          alt="Spacious Premium Room interior at Thulasi Residency"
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
                Photography
              </motion.p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.45rem] font-medium text-[#164A32] leading-[1.08] tracking-tight">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Moments at
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Thulasi Residency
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
                Explore all 56 spaces, rooms, swimming pool, interiors and
                serene garden moments at Thulasi Residency.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="relative py-16 lg:py-24 bg-heritage-pattern overflow-hidden">
        <HeritageBackground />
        {/* Top-left & top-right Thulasi leaves framing the gallery start */}
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-8 -left-12 w-52 sm:w-64 lg:w-72 rotate-[158deg] -scale-x-100 drop-shadow-[0_8px_16px_rgba(67,131,75,0.16)] z-0"
        />
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-6 -right-10 sm:-top-8 sm:-right-12 w-56 sm:w-72 lg:w-80 -rotate-[12deg] drop-shadow-[0_10px_18px_rgba(67,131,75,0.16)] z-0"
        />
        {/* Bottom-left & bottom-right Thulasi leaf sprigs */}
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute -bottom-10 -left-12 w-52 lg:w-60 rotate-[24deg] -scale-x-100 drop-shadow-[0_8px_16px_rgba(22,74,50,0.14)] z-0"
        />
        <img
          src="/images/decor/thulasi-leaves.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block absolute -bottom-10 -right-12 w-52 lg:w-60 -rotate-[18deg] drop-shadow-[0_8px_16px_rgba(22,74,50,0.14)] z-0"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid images={GALLERY_IMAGES} showFilters />

          <div className="mt-16 rounded-3xl bg-[#FBF5E9] border border-[#D99A20]/30 p-8 sm:p-10 text-center">
            <h2 className="font-serif text-3xl font-semibold text-[#164A32] mb-2">
              Experience It in Person
            </h2>
            <p className="text-sm sm:text-base text-[#3D4A42] max-w-xl mx-auto mb-6">
              Planning a visit to Mannargudi? Reach out directly to check room
              availability and reserve your peaceful stay.
            </p>
            <WhatsAppButton label="Book Through WhatsApp" size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}

