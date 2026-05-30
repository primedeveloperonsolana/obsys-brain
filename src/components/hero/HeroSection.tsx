'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import GradientCanvas from './GradientCanvas';
import CosmicParticles from './CosmicParticles';
import FloatingShapes from './FloatingShapes';
import Starfield from './Starfield';
import Equations from './Equations';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function onScroll() {
      setScrollY(window.scrollY);
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030308] via-bg-primary to-bg-primary" />
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
      <Starfield />
      <GradientCanvas />
      <CosmicParticles />
      <FloatingShapes />
      <Equations />

      {/* Ambient orbs with drift */}
      <div className="absolute top-[15%] left-[20%] w-[500px] h-[500px] bg-accent-cyan/[0.03] rounded-full blur-[150px] pointer-events-none ambient-drift" />
      <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] bg-accent-purple/[0.04] rounded-full blur-[130px] pointer-events-none ambient-drift" style={{ animationDelay: '-5s' }} />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/[0.02] rounded-full blur-[200px] pointer-events-none ambient-drift" style={{ animationDelay: '-10s' }} />

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-bg-primary via-bg-primary/80 to-transparent pointer-events-none z-10" />

      {/* Decorative top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-cyan/[0.04] rounded-full blur-[180px] pointer-events-none" />

      {/* Horizontal glow line */}
      <div className="absolute top-[60%] left-0 right-0 h-px glow-line pointer-events-none z-10" />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="mb-8"
        >
          <motion.span
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block px-6 py-2.5 rounded-full glass text-accent-cyan text-[10px] font-mono tracking-[0.2em] uppercase border border-accent-cyan/10"
          >
            <span className="dot-pulse inline-block w-1.5 h-1.5 rounded-full bg-accent-green mr-2 -translate-y-px" />
            Research Protocol v2.7.1 — System Online
          </motion.span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.05] mb-6"
          style={{ transform: `translate(${mousePos.x * 3}px, ${mousePos.y * 2}px)` }}
        >
          <span className="text-text-primary block">OBSERVER</span>
          <span className="text-white/60 block">CONSISTENCY</span>
          <span className="gradient-text-cyan text-4xl sm:text-5xl md:text-6xl lg:text-7xl block mt-1">ANALYSIS SYSTEM</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed"
        >
          Evaluating the statistical legitimacy of your continuous existence.
        </motion.p>

        {/* Status bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-14 inline-flex items-center gap-6 px-8 py-3.5 rounded-full glass-premium border border-white/[0.04]"
        >
          <div className="flex items-center gap-2.5">
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-accent-green status-dot"
            />
            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-text-muted">System Online</span>
          </div>
          <div className="w-px h-4 bg-white/[0.08]" />
          <span className="text-[10px] font-mono text-text-muted tracking-wider">Entropy: 2.731 × 10²³</span>
          <div className="w-px h-4 bg-white/[0.08]" />
          <span className="text-[10px] font-mono text-text-muted tracking-wider">Observers: 7,710,944</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-[0.2em] text-text-muted font-mono">Scroll to begin analysis</span>
          <div className="w-px h-12 bg-gradient-to-b from-accent-cyan/40 to-transparent" />
        </motion.div>
      </motion.div>

      {/* Scroll opacity */}
      <div
        className="absolute inset-0 z-10 pointer-events-none gpu-accelerated"
        style={{
          opacity: Math.max(0, Math.min(1, scrollY / 400)),
          background: 'linear-gradient(to bottom, transparent 0%, #0a0a0a 100%)',
        }}
      />
    </section>
  );
}
