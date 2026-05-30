'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import dynamic from 'next/dynamic';

const NeuralBrain = dynamic(() => import('@/components/three/NeuralBrain'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[60vh] md:h-[80vh] flex items-center justify-center">
      <div className="relative">
        <div className="w-20 h-20 border border-accent-cyan/20 rounded-full animate-spin flex items-center justify-center">
          <div className="w-10 h-10 border-t-2 border-accent-cyan/50 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.6s' }} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-accent-cyan/40" />
        </div>
      </div>
    </div>
  ),
});

export default function NeuralReconstruction() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' });

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 overflow-hidden">
      {/* Ambient glow behind the 3D scene */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent-purple/[0.04] rounded-full blur-[180px] pointer-events-none ambient-drift" />

      <div className="section-divider mb-32" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent-cyan font-mono mb-4 block label-flicker">
            Section 01 / Neural Simulation
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 tracking-tight">
            Neural <span className="gradient-text-cyan">Reconstruction</span> Simulation
          </h2>
          <p className="text-text-muted max-w-xl mx-auto text-lg leading-relaxed">
            Consciousness can emerge before history does.
          </p>
        </motion.div>
      </div>

      {/* 3D Brain Visualization */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        <NeuralBrain />
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 mt-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid md:grid-cols-3 gap-5"
        >
          {[
            { label: 'Particles', value: '5,000', sub: 'Neural nodes from thermal noise', accent: 'text-accent-cyan', glow: 'shadow-[0_0_20px_rgba(0,204,255,0.06)]' },
            { label: 'Connections', value: '2,000', sub: 'Synaptic pathways', accent: 'text-accent-purple', glow: 'shadow-[0_0_20px_rgba(124,58,237,0.06)]' },
            { label: 'Formation Time', value: '0.7s', sub: 'From random fluctuation', accent: 'text-accent-green', glow: 'shadow-[0_0_20px_rgba(0,204,136,0.06)]' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 + i * 0.15 }}
              className={`gradient-border-static glass-premium rounded-lg p-6 text-center premium-card ${stat.glow}`}
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-3 font-mono">{stat.label}</div>
              <div className={`text-3xl font-mono font-bold ${stat.accent}`}>{stat.value}</div>
              <div className="text-xs text-text-muted mt-2">{stat.sub}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
