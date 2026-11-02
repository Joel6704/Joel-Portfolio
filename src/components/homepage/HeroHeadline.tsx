import React from 'react';
import { motion, type Variants } from 'framer-motion';

interface HeroHeadlineProps {
  line1: string;
  line2: string;
  line3: string;
}

export const HeroHeadline: React.FC<HeroHeadlineProps> = ({ line1, line2, line3 }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.08,
      },
    },
  };

  const lineVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.h1
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="font-space font-extrabold text-[2.6rem] sm:text-[3.8rem] md:text-[4.2rem] lg:text-[4.1rem] xl:text-[4.75rem] uppercase tracking-tight text-white leading-[1.04] mb-6 select-none"
    >
      {/* Line 1: Clean Crisp White Typography */}
      <motion.div variants={lineVariants} className="overflow-hidden">
        <span className="block drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">{line1}</span>
      </motion.div>

      {/* Line 2: Clean Crisp White Typography */}
      <motion.div variants={lineVariants} className="overflow-hidden">
        <span className="block drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">{line2}</span>
      </motion.div>

      {/* Line 3: Tech-Inspired Cyan-to-Purple Radiant Gradient Typography */}
      <motion.div variants={lineVariants} className="overflow-hidden pt-1.5">
        <span className="relative inline-block italic font-black">
          {/* Main Gradient Text */}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#C084FC] drop-shadow-[0_0_35px_rgba(0,240,255,0.45)]">
            {line3}
          </span>

          {/* Soft Underlying Neon Glow Accent */}
          <span
            className="absolute -inset-x-3 -bottom-1 h-3 pointer-events-none opacity-45 blur-lg rounded-full animate-pulse"
            style={{
              background: 'linear-gradient(90deg, #00F0FF, #008CFF, #A855F7)',
            }}
            aria-hidden="true"
          />
        </span>
      </motion.div>
    </motion.h1>
  );
};

export default HeroHeadline;
