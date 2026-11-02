import React, { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

interface HeroActionsProps {
  primaryLabel: string;
  primaryHref: string;
  resumeHref?: string;
  resumeFileName?: string;
}

export const HeroActions: React.FC<HeroActionsProps> = ({
  primaryLabel,
  primaryHref,
  resumeHref = '/Joel-Thomas-Resume.pdf',
  resumeFileName = 'Joel-Thomas-Resume.pdf',
}) => {
  const primaryRef = useRef<HTMLAnchorElement | null>(null);
  const secondaryRef = useRef<HTMLAnchorElement | null>(null);

  // 3D Tilt for Primary Button
  const handlePrimaryMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = primaryRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x - rect.width / 2) / (rect.width / 2);
    const normY = (y - rect.height / 2) / (rect.height / 2);

    el.style.setProperty('--tilt-x', `${(-normY * 9).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(normX * 9).toFixed(2)}deg`);
    el.style.setProperty('--glare-x', `${x.toFixed(1)}px`);
    el.style.setProperty('--glare-y', `${y.toFixed(1)}px`);
    el.style.setProperty('--glare-opacity', '1');
  }, []);

  const handlePrimaryMouseLeave = useCallback(() => {
    const el = primaryRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--glare-opacity', '0');
  }, []);

  // 3D Tilt for Secondary Button
  const handleSecondaryMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = secondaryRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x - rect.width / 2) / (rect.width / 2);
    const normY = (y - rect.height / 2) / (rect.height / 2);

    el.style.setProperty('--tilt-x', `${(-normY * 9).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(normX * 9).toFixed(2)}deg`);
    el.style.setProperty('--glare-x', `${x.toFixed(1)}px`);
    el.style.setProperty('--glare-y', `${y.toFixed(1)}px`);
    el.style.setProperty('--glare-opacity', '1');
  }, []);

  const handleSecondaryMouseLeave = useCallback(() => {
    const el = secondaryRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--glare-opacity', '0');
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-wrap items-center gap-4 sm:gap-5 mb-10 select-none z-20"
    >
      {/* ── 1. PRIMARY BUTTON: "View Work" with 3D Depth, Gradient & Cursor Glare ── */}
      <a
        ref={primaryRef}
        href={primaryHref}
        onMouseMove={handlePrimaryMouseMove}
        onMouseLeave={handlePrimaryMouseLeave}
        style={{
          transform: 'perspective(700px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))',
        }}
        className="group relative px-8 sm:px-9 py-3.5 sm:py-4 rounded-full font-space text-xs sm:text-sm font-extrabold tracking-wider uppercase inline-flex items-center justify-center gap-2.5 overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 active:scale-95 shadow-[0_10px_28px_-6px_rgba(0,140,255,0.55),0_0_20px_rgba(0,240,255,0.35)] hover:shadow-[0_16px_36px_-6px_rgba(0,229,255,0.7),0_0_30px_rgba(0,140,255,0.5)] cursor-pointer text-slate-950"
      >
        {/* Blue-to-Cyan Vibrant Tech Gradient Background */}
        <span
          className="absolute inset-0 bg-gradient-to-r from-[#00F0FF] via-[#008CFF] to-[#0055D4] transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        />

        {/* Dynamic Cursor-Tracking Glare Highlight */}
        <span
          className="absolute inset-0 pointer-events-none rounded-full transition-opacity duration-200"
          style={{
            opacity: 'var(--glare-opacity, 0)',
            background:
              'radial-gradient(circle 90px at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.45), transparent 80%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle Sweeping Shimmer Reflection */}
        <span
          className="absolute inset-0 w-1/2 h-full bg-white/25 skew-x-12 -translate-x-full group-hover:translate-x-[320%] transition-transform duration-1000 ease-out pointer-events-none"
          aria-hidden="true"
        />

        {/* Button Content */}
        <span className="relative z-10 text-slate-950 font-black tracking-widest drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]">
          {primaryLabel}
        </span>
        <ArrowRight
          size={16}
          className="relative z-10 text-slate-950 transition-transform duration-300 group-hover:translate-x-1.5"
        />
      </a>

      {/* ── 2. SECONDARY BUTTON: "Download Resume" with 3D Bevel, Glass Glow & Tilt ── */}
      <a
        ref={secondaryRef}
        href={resumeHref}
        download={resumeFileName}
        onMouseMove={handleSecondaryMouseMove}
        onMouseLeave={handleSecondaryMouseLeave}
        style={{
          transform: 'perspective(700px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))',
        }}
        className="group relative p-[1.5px] rounded-full inline-flex items-center justify-center transition-all duration-300 ease-out hover:-translate-y-1 active:scale-95 shadow-[0_10px_28px_-6px_rgba(0,0,0,0.8),0_0_20px_rgba(0,140,255,0.2)] hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.9),0_0_30px_rgba(0,229,255,0.45)] cursor-pointer"
      >
        {/* Animated Gradient Border Ring */}
        <span
          className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/60 via-blue-500/50 to-purple-500/60 group-hover:from-cyan-300 group-hover:via-sky-400 group-hover:to-blue-400 transition-all duration-300"
          aria-hidden="true"
        />

        {/* Inner Glassmorphism Dark Navy Core */}
        <span className="relative w-full h-full px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#050C1F]/90 group-hover:bg-[#071333]/90 backdrop-blur-xl flex items-center gap-2.5 font-space text-xs sm:text-sm font-extrabold tracking-wider uppercase text-white transition-all duration-300 overflow-hidden">
          {/* Dynamic Cursor-Tracking Glare Highlight */}
          <span
            className="absolute inset-0 pointer-events-none rounded-full transition-opacity duration-200"
            style={{
              opacity: 'var(--glare-opacity, 0)',
              background:
                'radial-gradient(circle 90px at var(--glare-x, 50%) var(--glare-y, 50%), rgba(0,240,255,0.25), transparent 80%)',
            }}
            aria-hidden="true"
          />

          {/* Subtle Ambient Hover Glow Wash */}
          <span
            className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/10 via-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            aria-hidden="true"
          />

          <Download
            size={16}
            className="relative z-10 text-cyan-400 group-hover:text-cyan-300 group-hover:translate-y-0.5 transition-all duration-300"
          />
          <span className="relative z-10 text-slate-100 group-hover:text-white transition-colors duration-300">
            Download Resume
          </span>
        </span>
      </a>
    </motion.div>
  );
};

export default HeroActions;
