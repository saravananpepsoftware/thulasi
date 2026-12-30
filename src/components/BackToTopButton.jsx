import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScrollPosition';

export default function BackToTopButton() {
  const scrollY = useScrollPosition();
  const visible = scrollY > 320;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 14, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.85 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[76px] right-5 z-40 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFDF7]/95 backdrop-blur-sm text-[#164A32] border border-[#D99A20]/65 shadow-[0_8px_24px_rgba(22,74,50,0.2)] hover:bg-[#164A32] hover:text-[#F4D58A] hover:border-[#D99A20] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" strokeWidth={2.2} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

