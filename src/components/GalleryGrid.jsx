import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/gallery';

export default function GalleryGrid({ images, showFilters = true }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages =
    activeCategory === 'All'
      ? images
      : images.filter((img) => img.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <div>
      {showFilters && (
        <div
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10"
          role="tablist"
          aria-label="Gallery categories"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                  isActive
                    ? 'bg-[#164A32] text-[#FFFDF7] border-[#164A32] shadow-sm'
                    : 'bg-[#FFFFFF] text-[#2B3E33] border-[#D99A20]/30 hover:border-[#D99A20] hover:bg-[#FBF5E9]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Responsive masonry-inspired grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-flow-row-dense gap-4 sm:gap-6 auto-rows-[215px] sm:auto-rows-[270px]"
      >
        <AnimatePresence mode="popLayout">
          {filteredImages.map((img, idx) => (
            <motion.button
              layout
              key={img.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-[#D99A20]/25 bg-[#F8EBD0]/35 text-left shadow-[0_8px_24px_rgba(22,74,50,0.06)] focus-visible:outline-[#D99A20] ${
                activeCategory === 'All' && img.span ? img.span : ''
              }`}
              aria-label={`View ${img.title}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#164A32]/65 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FFFDF7]/90 text-[#164A32] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                <Expand className="w-4 h-4" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                <div>
                  <span className="inline-block text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F4D58A] mb-1">
                    {img.category}
                  </span>
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-[#FFFDF7] leading-tight">
                    {img.title}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal (Bright Warm Ivory Hospitality Frame) */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredImages[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#FFFDF7]/96 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <div
              className="relative w-full max-w-5xl bg-[#FFFFFF] rounded-3xl border border-[#D99A20]/40 shadow-[0_24px_80px_rgba(22,74,50,0.16)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D99A20]/20 bg-[#FBF5E9]/70">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B77912]">
                    {filteredImages[lightboxIndex].category}
                  </span>
                  <span className="text-[#D99A20]/60">•</span>
                  <span className="text-xs font-medium text-[#3D4A42]">
                    {lightboxIndex + 1} / {filteredImages.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="w-9 h-9 rounded-full border border-[#D99A20]/40 bg-[#FFFDF7] text-[#164A32] inline-flex items-center justify-center hover:bg-[#164A32] hover:text-[#FFFDF7] transition-colors"
                  aria-label="Close lightbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Image stage */}
              <div className="relative bg-[#FBF5E9] flex items-center justify-center aspect-[16/10] max-h-[68vh] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={filteredImages[lightboxIndex].id}
                    src={filteredImages[lightboxIndex].src}
                    alt={filteredImages[lightboxIndex].alt}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-contain"
                  />
                </AnimatePresence>

                {filteredImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FFFDF7]/92 border border-[#D99A20]/45 text-[#164A32] inline-flex items-center justify-center shadow-md hover:bg-[#164A32] hover:text-[#FFFDF7] transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FFFDF7]/92 border border-[#D99A20]/45 text-[#164A32] inline-flex items-center justify-center shadow-md hover:bg-[#164A32] hover:text-[#FFFDF7] transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption */}
              <div className="px-6 py-4 bg-[#FFFFFF] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-serif text-2xl font-semibold text-[#164A32]">
                  {filteredImages[lightboxIndex].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4C5A51]">
                  {filteredImages[lightboxIndex].alt}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

