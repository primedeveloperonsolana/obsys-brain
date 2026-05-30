'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';

interface TimelineNode {
  id: string;
  label: string;
  year: string;
  memory: string;
  detail: string;
}

const timelineNodes: TimelineNode[] = [
  {
    id: 'birth',
    label: 'Birth',
    year: 'Year 0',
    memory: 'A flash of light. Pressure. Sound. The first sensation of existence.',
    detail: 'Episodic memory formation begins at approximately 0.3 seconds post-birth. The hippocampus has not yet developed. All "memories" of this period are confabulations.',
  },
  {
    id: 'childhood',
    label: 'Childhood',
    year: 'Year 1-12',
    memory: 'Summer afternoons. The smell of cut grass. A voice calling your name.',
    detail: 'Childhood amnesia affects memories before age 3-4. The brain overwrites neural pathways during development. What you remember is a reconstruction, not a recording.',
  },
  {
    id: 'adolescence',
    label: 'Adolescence',
    year: 'Year 13-18',
    memory: 'The feeling of being watched. A first kiss. The certainty that everything matters.',
    detail: 'During adolescence, the prefrontal cortex is still developing. Emotional memories are encoded with heightened intensity but distorted accuracy. Every memory is filtered through a lens of incomplete cognition.',
  },
  {
    id: 'present',
    label: 'Present',
    year: 'Now',
    memory: 'You are reading this. Your eyes are moving. You are aware of yourself.',
    detail: 'The present moment is the only verifiable data point. The continuity between this moment and the previous one is assumed, not proven. Observer persistence is maintained through constant re-verification.',
  },
];

export default function MemoryTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  const [revealedCount, setRevealedCount] = useState(0);
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [showFinal, setShowFinal] = useState(false);

  const handleReveal = useCallback((index: number) => {
    if (index > revealedCount) return;
    if (index === revealedCount) {
      setRevealedCount((prev) => {
        const next = prev + 1;
        if (next === timelineNodes.length) {
          setTimeout(() => setShowFinal(true), 800);
        }
        return next;
      });
    }
    setSelectedNode(index);
  }, [revealedCount]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center py-32 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-accent-cyan/[0.03] rounded-full blur-[140px] pointer-events-none ambient-drift" />

      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent-cyan font-mono mb-4 block label-flicker">
            Section 02 / Memory Analysis
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 tracking-tight">
            What is a <span className="gradient-text-cyan">Memory</span>?
          </h2>
          <p className="text-text-muted max-w-xl text-lg leading-relaxed">
            Every memory is evidence. Evidence can be fabricated.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mb-16">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent -translate-y-1/2" />

          <div className="relative flex justify-between items-center">
            {timelineNodes.map((node, index) => {
              const isRevealed = index < revealedCount;
              const isNext = index === revealedCount;
              const isSelected = selectedNode === index;

              return (
                <div key={node.id} className="timeline-node flex flex-col items-center relative z-10">
                  <button
                    onClick={() => handleReveal(index)}
                    disabled={!isRevealed && !isNext}
                    className={`
                      relative w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center
                      transition-all duration-500 cursor-pointer outline-none
                      ${isRevealed
                        ? 'glow-cyan border-2 border-accent-cyan bg-gradient-to-br from-accent-cyan/15 to-accent-purple/10 hover:from-accent-cyan/25 hover:to-accent-purple/20'
                        : isNext
                          ? 'border border-accent-cyan/30 bg-accent-cyan/5 animate-pulse hover:bg-accent-cyan/15'
                          : 'border border-white/5 bg-bg-tertiary/50 opacity-30 cursor-not-allowed'
                      }
                      ${isSelected ? 'ring-2 ring-accent-cyan/50 scale-110' : ''}
                    `}
                  >
                    {isRevealed ? (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                        className="text-accent-cyan text-lg md:text-xl font-bold font-mono"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </motion.div>
                    ) : isNext ? (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-3 h-3 rounded-full bg-accent-cyan/40"
                      />
                    ) : (
                      <div className="w-3 h-3 rounded-full bg-white/5" />
                    )}
                  </button>

                  <div className="mt-5 text-center">
                    <div className={`text-sm md:text-base font-bold transition-all duration-500 ${isRevealed ? 'text-text-primary' : 'text-text-muted/30 blur-sm'}`}>
                      {node.label}
                    </div>
                    <div className={`text-xs font-mono mt-1 transition-all duration-500 ${isRevealed ? 'text-text-muted' : 'text-text-muted/20 blur-sm'}`}>
                      {node.year}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revealed memory detail */}
        <AnimatePresence mode="wait">
          {selectedNode !== null && revealedCount > 0 && (
            <motion.div
              key={selectedNode}
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(5px)' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="mb-12"
            >
              <div className="gradient-border glass-premium rounded-lg p-6 md:p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center">
                    <span className="text-accent-cyan text-sm font-mono font-bold">
                      {String(selectedNode + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <div className="text-base font-bold text-text-primary">{timelineNodes[selectedNode].label}</div>
                    <div className="text-xs text-text-muted font-mono">{timelineNodes[selectedNode].year}</div>
                  </div>
                </div>

                <div className="text-text-secondary text-base md:text-lg leading-relaxed mb-4 font-medium italic border-l-2 border-accent-cyan/30 pl-5">
                  “{timelineNodes[selectedNode].memory}”
                </div>

                <div className="text-xs text-text-muted font-mono leading-relaxed">
                  {timelineNodes[selectedNode].detail}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress */}
        {revealedCount < timelineNodes.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-premium border border-white/[0.04]">
              <div className="flex gap-2">
                {timelineNodes.map((_, i) => (
                  <motion.div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all duration-500 ${
                      i < revealedCount ? 'bg-accent-cyan' : i === revealedCount ? 'bg-accent-cyan/40 animate-pulse' : 'bg-white/10'
                    }`}
                    animate={i === revealedCount ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                ))}
              </div>
              <span className="text-[10px] text-text-muted font-mono tracking-wider">
                {revealedCount === 0 ? 'Click to uncover your first memory' : `Click to reveal ${timelineNodes.length - revealedCount} more`}
              </span>
            </div>
          </motion.div>
        )}

        <AnimatePresence>
          {showFinal && (
            <motion.div
              initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8 }}
              className="gradient-border glass-premium rounded-lg p-6"
            >
              <div className="font-mono text-sm space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-accent-amber text-lg flex-shrink-0 mt-0.5">⚠</span>
                  <span className="text-text-muted">Memory coherence detected across all temporal nodes</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent-cyan text-lg flex-shrink-0 mt-0.5">ℹ</span>
                  <span className="text-text-muted">Coherence does not imply historical continuity</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent-red text-lg flex-shrink-0 mt-0.5">!</span>
                  <span className="text-text-muted">Probability of fabricated memory sequence: <span className="text-accent-red font-bold">99.9999997%</span></span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
