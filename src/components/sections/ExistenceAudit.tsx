'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';

export default function ExistenceAudit() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  const [submitted, setSubmitted] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<'coherence' | 'proof' | null>(null);

  const handleSubmit = () => {
    setSubmitted(true);
    setAnalyzing(true);

    setTimeout(() => {
      setAnalyzing(false);
      setResult('coherence');

      setTimeout(() => {
        setResult('proof');
      }, 3000);
    }, 2500);
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center py-32 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-amber/[0.03] rounded-full blur-[150px] pointer-events-none ambient-drift" />

      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent-amber font-mono mb-4 block label-flicker">
            Section 04 / Existence Audit
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 tracking-tight">
            Personal <span className="gradient-text-cyan">Existence</span> Audit
          </h2>
          <p className="text-text-muted max-w-xl text-lg leading-relaxed">
            Your answers are not being stored. They are being evaluated.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {[
                { id: 'earliest', label: 'What is your earliest memory?', placeholder: 'Describe the first thing you remember...' },
                { id: 'yesterday', label: 'What happened yesterday?', placeholder: 'Recall the events of the previous day...' },
                { id: 'breakfast', label: 'What did you eat this morning?', placeholder: 'Describe your most recent meal...' },
              ].map((field, index) => (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="gradient-border-static glass-premium rounded-lg p-5"
                >
                  <label className="block text-sm font-medium text-text-secondary mb-3">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 rounded-lg bg-bg-primary/50 border border-white/[0.06] text-text-primary placeholder:text-text-muted/30 focus:border-accent-cyan/40 focus:outline-none focus:shadow-[0_0_20px_rgba(0,204,255,0.06)] transition-all duration-400"
                  />
                </motion.div>
              ))}

              <motion.button
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                onClick={handleSubmit}
                className="btn-premium w-full py-4 rounded-lg border border-accent-cyan/20 bg-gradient-to-r from-accent-cyan/[0.08] to-accent-purple/[0.08] text-accent-cyan font-mono text-sm uppercase tracking-[0.15em] hover:from-accent-cyan/[0.15] hover:to-accent-purple/[0.15] transition-all duration-400"
              >
                Submit for Analysis
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              {analyzing ? (
                <div className="space-y-8">
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 border-2 border-accent-cyan/20 rounded-full animate-spin" />
                    <div className="absolute inset-2 border-t-2 border-accent-cyan/50 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
                    <div className="absolute inset-4 border border-accent-purple/30 rounded-full animate-ping" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-accent-cyan/40" />
                    </div>
                  </div>
                  <div className="font-mono text-sm gradient-text-cyan animate-pulse">
                    Analyzing memory coherence...
                  </div>
                  <div className="font-mono text-xs text-text-muted space-y-2">
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      Cross-referencing temporal markers
                    </motion.div>
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    >
                      Evaluating narrative consistency
                    </motion.div>
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    >
                      Checking against entropy baseline
                    </motion.div>
                  </div>
                </div>
              ) : result === 'coherence' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-green/20 to-accent-cyan/20 flex items-center justify-center mx-auto glow-green">
                    <svg className="w-12 h-12 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold gradient-text-green">
                    Memory Coherence Detected
                  </h3>
                  <p className="text-text-muted max-w-md mx-auto">
                    Your responses demonstrate internal consistency across temporal markers.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-amber/20 to-accent-red/10 flex items-center justify-center mx-auto">
                    <svg className="w-12 h-12 text-accent-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-accent-amber">
                    Memory Coherence Is Not Proof of Historical Continuity
                  </h3>
                  <p className="text-text-muted max-w-md mx-auto">
                    A Boltzmann brain with fabricated memories would produce identical coherence metrics.
                    <br /><br />
                    <span className="text-xs font-mono text-accent-amber">
                      Coherence ≠ Authenticity
                    </span>
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
