import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const BackgroundEffects: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isInteractive] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return isFinePointer && !prefersReducedMotion;
  });

  // Mouse Parallax Coordinates for Background Elements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 80 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax transforms for atmospheric beams
  const beam1X = useTransform(smoothX, [-0.5, 0.5], [-25, 25]);
  const beam1Y = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const beam2X = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const beam2Y = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  const gridParallaxX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const gridParallaxY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    if (!isInteractive) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isInteractive, mouseX, mouseY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle pool: 42 lightweight drifting particles with electric cyan, blue & purple accents
    interface Particle {
      x: number;
      y: number;
      radius: number;
      speedX: number;
      speedY: number;
      opacity: number;
      fadeSpeed: number;
      hue: 'cyan' | 'purple' | 'blue';
    }

    const particleCount = 42;
    const particles: Particle[] = [];
    const hues: ('cyan' | 'purple' | 'blue')[] = ['cyan', 'cyan', 'blue', 'purple'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.6,
        speedX: (Math.random() - 0.5) * 0.22,
        speedY: (Math.random() - 0.5) * 0.22 - 0.08,
        opacity: Math.random() * 0.5 + 0.15,
        fadeSpeed: (Math.random() * 0.005 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
        hue: hues[Math.floor(Math.random() * hues.length)],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity += p.fadeSpeed;

        if (p.opacity > 0.65 || p.opacity < 0.12) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.hue === 'purple') {
          ctx.fillStyle = `rgba(168, 85, 247, ${p.opacity})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#A855F7';
        } else if (p.hue === 'blue') {
          ctx.fillStyle = `rgba(0, 140, 255, ${p.opacity})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#008CFF';
        } else {
          ctx.fillStyle = `rgba(0, 240, 255, ${p.opacity})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#00F0FF';
        }
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
      {/* 1. Deep Midnight Navy / Almost-Black Base Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 65% at 50% -10%, #06112C 0%, #030818 45%, #02050E 100%)',
        }}
      />

      {/* 2. Soft Animated Blue & Purple Ambient Light Beams */}
      <motion.div
        style={isInteractive ? { x: beam1X, y: beam1Y } : undefined}
        className="absolute top-[-5%] left-[8%] w-[680px] h-[520px] rounded-full opacity-25 filter blur-[95px] pointer-events-none"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: 'radial-gradient(circle, #008CFF 0%, #6366F1 45%, #0047BA 70%, transparent 100%)',
          }}
        />
      </motion.div>

      <motion.div
        style={isInteractive ? { x: beam2X, y: beam2Y } : undefined}
        className="absolute top-[12%] right-[4%] w-[620px] h-[620px] rounded-full opacity-30 filter blur-[105px] pointer-events-none"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: 'radial-gradient(circle, #00F0FF 0%, #008CFF 35%, #8B5CF6 65%, transparent 85%)',
          }}
        />
      </motion.div>

      {/* 3. Subtle Cybernetic Coordinate Grid with Radial Vignette */}
      <motion.div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          ...(isInteractive ? { x: gridParallaxX, y: gridParallaxY } : {}),
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black 20%, transparent 75%)',
        }}
      />

      {/* 4. Canvas for Tiny Floating Cyan & Purple Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* 5. Glowing Orbital Lines with Neon Trace */}
      <div className="absolute right-0 bottom-12 w-[380px] h-[280px] opacity-40 pointer-events-none">
        <svg
          viewBox="0 0 380 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path
            d="M 40 260 C 140 230, 250 170, 350 40"
            stroke="url(#neon-line-grad)"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-neon-trace"
          />
          <path
            d="M 10 280 C 120 240, 230 190, 370 80"
            stroke="rgba(168, 85, 247, 0.25)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="neon-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#008CFF" stopOpacity="0.1" />
              <stop offset="45%" stopColor="#00F0FF" stopOpacity="0.8" />
              <stop offset="85%" stopColor="#A855F7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#008CFF" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 6. Seamless Bottom Vignette Gradient to transition cleanly into Next Sections */}
      <div
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #02050E 15%, transparent 100%)',
        }}
      />
    </div>
  );
};

export default BackgroundEffects;
