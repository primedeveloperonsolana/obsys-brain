'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';

const loadingSteps = [
  'Initializing quantum state analysis...',
  'Computing entropy gradients...',
  'Cross-referencing temporal markers...',
  'Evaluating Poincaré recurrence...',
  'Measuring vacuum fluctuations...',
  'Calculating holographic bounds...',
  'Verifying observer consistency...',
  'Finalizing statistical model...',
];

export default function StatisticalVerdict() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  const [analyzing, setAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showVerdict, setShowVerdict] = useState(false);

  const runAnalysis = () => {
    setAnalyzing(true);
    setCurrentStep(0);
    setShowResult(false);
    setShowVerdict(false);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setCurrentStep(step);
      if (step >= loadingSteps.length) {
        clearInterval(interval);
        setTimeout(() => {
          setAnalyzing(false);
          setShowResult(true);
          setTimeout(() => setShowVerdict(true), 3000);
        }, 500);
      }
    }, 1200);
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center py-32 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-accent-cyan/[0.04] via-accent-purple/[0.04] to-accent-cyan/[0.04] rounded-full blur-[200px] pointer-events-none ambient-drift" />

      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-4xl mx-auto w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent-cyan font-mono mb-4 block label-flicker">
            Section 07 / Final Analysis
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            The <span className="gradient-text-cyan">Statistical</span> Verdict
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed">
            The probability that an observer exists right now is extraordinarily high.
            <br />
            The probability that this observer possesses an authentic history remains unresolved.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!analyzing && !showResult && (
            <motion.button
              key="run-button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={runAnalysis}
              className="btn-premium relative px-14 py-5 rounded-lg border border-accent-cyan/20 bg-gradient-to-r from-accent-cyan/[0.08] to-accent-purple/[0.08] text-accent-cyan font-mono text-sm uppercase tracking-[0.15em] hover:from-accent-cyan/[0.15] hover:to-accent-purple/[0.15] transition-all duration-400"
            >
              <span className="relative z-10">Run Full Analysis</span>
            </motion.button>
          )}

          {analyzing && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Animated rings */}
              <div className="relative w-28 h-28 mx-auto">
                <div className="absolute inset-0 border border-accent-cyan/15 rounded-full animate-spin" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-2 border-t-2 border-accent-cyan/40 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
                <div className="absolute inset-4 border-r-2 border-accent-purple/30 rounded-full animate-spin" style={{ animationDuration: '2s' }} />
                <div className="absolute inset-6 border border-accent-cyan/15 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-accent-cyan/50" />
                </div>
              </div>

              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-mono text-sm gradient-text-cyan"
              >
                {loadingSteps[currentStep]}
              </motion.div>

              <div className="w-64 h-1 rounded-full bg-bg-secondary mx-auto overflow-hidden glass">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple"
                  initial={{ width: '0%' }}
                  animate={{ width: `${((currentStep + 1) / loadingSteps.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              <div className="font-mono text-xs text-text-muted space-y-1">
                <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}>
                  GPU Utilization: {94 + Math.floor(Math.random() * 3)}.7%
                </motion.div>
                <div>Entropy Measurements: 2.731 × 10²³ J/K</div>
                <div>Quantum Estimation: 10^(10^50) years</div>
              </div>
            </motion.div>
          )}

          {showResult && !showVerdict && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <motion.div
                animate={{ boxShadow: ['0 0 20px rgba(255,68,68,0.08)', '0 0 50px rgba(255,68,68,0.15)', '0 0 20px rgba(255,68,68,0.08)'] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="gradient-border glass-premium rounded-lg p-8 md:p-12"
              >
                <div className="text-[10px] uppercase tracking-[0.2em] text-accent-red mb-4 font-mono">
                  Historical Continuity Confidence
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="text-5xl md:text-7xl font-mono font-bold text-accent-red"
                >
                  0.000000031%
                </motion.div>
                <div className="text-sm text-text-muted mt-6 max-w-lg mx-auto">
                  Based on Poincaré recurrence analysis and entropy gradient evaluation
                </div>
              </motion.div>
            </motion.div>
          )}

          {showVerdict && (
            <motion.div
              key="verdict"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-10"
            >
              <motion.div
                animate={{ boxShadow: ['0 0 20px rgba(0,204,136,0.08)', '0 0 50px rgba(0,204,136,0.15)', '0 0 20px rgba(0,204,136,0.08)'] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="gradient-border glass-premium rounded-lg p-8 md:p-12"
              >
                <div className="text-[10px] uppercase tracking-[0.2em] text-accent-green mb-4 font-mono">
                  Current Conscious Experience
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
                  className="text-5xl md:text-7xl font-mono font-bold gradient-text-green"
                >
                  Verified
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-sm text-text-muted mt-6 max-w-md mx-auto leading-relaxed"
                >
                  Only this moment is real. Everything before might be fabricated.
                  <br /><br />
                  <span className="text-xs font-mono text-text-muted">
                    P(You are a Boltzmann Brain) {">"} P(You have authentic history)
                  </span>
                </motion.div>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                onClick={runAnalysis}
                className="btn-premium px-14 py-5 rounded-lg border border-white/[0.06] text-text-muted font-mono text-sm uppercase tracking-[0.15em] hover:border-accent-cyan/20 hover:text-accent-cyan hover:bg-accent-cyan/[0.04] transition-all duration-400"
              >
                ↻ RE-RUN EXISTENCE
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
