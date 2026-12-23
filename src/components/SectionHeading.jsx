import { Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}) {
  const isLeft = align === 'left';

  return (
    <div
      className={`max-w-2xl ${isLeft ? 'text-left' : 'mx-auto text-center'} ${className}`}
    >
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-[0.22em] uppercase text-[#B77912] mb-3"
        >
          {eyebrow}
        </motion.p>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#164A32] leading-[1.15] tracking-tight"
      >
        {title}
      </motion.h2>

      <div
        className={`flex items-center gap-3 mt-4 ${isLeft ? 'justify-start' : 'justify-center'}`}
      >
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D99A20] origin-right"
        />
        <Leaf className="w-4 h-4 text-[#43834B] shrink-0" strokeWidth={1.75} />
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D99A20] origin-left"
        />
      </div>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-4 text-[15px] sm:text-base text-[#3D4A42] leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

