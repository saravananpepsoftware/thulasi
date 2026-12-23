import { motion } from 'framer-motion';

const VARIANTS = {
  fadeUp: (y) => ({
    initial: { opacity: 0, y },
    inView: { opacity: 1, y: 0 },
  }),
  slideLeft: () => ({
    initial: { opacity: 0, x: -38 },
    inView: { opacity: 1, x: 0 },
  }),
  slideRight: () => ({
    initial: { opacity: 0, x: 38 },
    inView: { opacity: 1, x: 0 },
  }),
  zoomSoft: () => ({
    initial: { opacity: 0, scale: 0.93 },
    inView: { opacity: 1, scale: 1 },
  }),
  blurFade: () => ({
    initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
    inView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  }),
  clipReveal: () => ({
    initial: { opacity: 0, y: 16, clipPath: 'inset(10% 0% 0% 0% round 24px)' },
    inView: { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 24px)' },
  }),
};

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  once = true,
  variant = 'fadeUp',
  duration = 0.72,
}) {
  const preset = (VARIANTS[variant] || VARIANTS.fadeUp)(y);

  return (
    <motion.div
      initial={preset.initial}
      whileInView={preset.inView}
      viewport={{ once, amount: 'some' }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GoldLineReveal({ className = '', align = 'center' }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`h-[1.5px] origin-${align === 'left' ? 'left' : 'center'} ${
        align === 'left' ? 'gold-rule-left' : 'gold-divider'
      } ${className}`}
    />
  );
}
