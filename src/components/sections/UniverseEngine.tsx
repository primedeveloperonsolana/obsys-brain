'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';

export default function UniverseEngine() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setShowComparison(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center py-32 px-6 overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-accent-purple/[0.04] rounded-full blur-[150px] pointer-events-none ambient-drift" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent-cyan/[0.03] rounded-full blur-[130px] pointer-events-none ambient-drift" style={{ animationDelay: '-7s' }} />

      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent-purple font-mono mb-4 block label-flicker">
            Section 03 / Probability Engine
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 tracking-tight">
            Universe <span className="gradient-text-purple">Probability</span> Engine
          </h2>
          <p className="text-text-muted max-w-xl text-lg leading-relaxed">
            Comparing the thermodynamic cost of consciousness versus cosmos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="gradient-border glass-premium rounded-lg p-8 premium-card"
          >
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-4 font-mono">Universe Generation Cost</div>
            <div className="text-5xl md:text-6xl font-mono font-bold text-text-primary mb-4">
              10<sup className="text-2xl md:text-3xl text-accent-purple">120</sup>
            </div>
            <div className="text-sm text-text-muted">Operations required to generate observable universe</div>
            <div className="mt-5 pt-5 border-t border-white/[0.04] font-mono text-xs text-accent-purple">
              S_univ = k_B ln(Ω_univ) ≈ 10¹²⁰
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="gradient-border glass-premium rounded-lg p-8 premium-card"
          >
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-4 font-mono">Brain Generation Cost</div>
            <div className="text-5xl md:text-6xl font-mono font-bold text-text-primary mb-4">
              10<sup className="text-2xl md:text-3xl text-accent-cyan">40</sup>
            </div>
            <div className="text-sm text-text-muted">Operations required to generate conscious observer</div>
            <div className="mt-5 pt-5 border-t border-white/[0.04] font-mono text-xs text-accent-cyan">
              S_brain = k_B ln(Ω_brain) ≈ 10⁴⁰
            </div>
          </motion.div>
        </div>

        {showComparison && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="gradient-border glass-premium rounded-lg p-6 md:p-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="gradient-text-cyan text-sm font-bold">i</span>
              </div>
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-lg md:text-xl font-bold text-text-primary mb-3"
                >
                  A single conscious observer may require less entropy than an entire cosmos.
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-sm text-text-muted leading-relaxed"
                >
                  P(brain) / P(universe) ≈ exp(10⁸⁰) — Boltzmann brains statistically dominate in eternal inflation models.
                  <br />
                  <span className="text-accent-cyan font-mono text-xs mt-4 block">
                    Reference: Carroll, S. (2017). “Why Boltzmann Brains Are Bad.” arXiv:1702.00850
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
