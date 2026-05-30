'use client';

import { useRef, useMemo } from 'react';
import { motion, useInView } from 'motion/react';

interface Observer {
  id: number;
  status: 'Unverified' | 'Dissolved' | 'Memory Inconsistent' | 'Verified' | 'Temporal Anomaly';
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateObservers(count: number): Observer[] {
  const rand = seededRandom(4567);
  const statuses: Observer['status'][] = ['Unverified', 'Dissolved', 'Memory Inconsistent', 'Verified', 'Temporal Anomaly'];
  return Array.from({ length: count }, (_, i) => ({
    id: 7710940 + i,
    status: statuses[Math.floor(rand() * statuses.length)],
  }));
}

const statusColors: Record<string, string> = {
  'Unverified': 'text-text-muted border-white/5',
  'Dissolved': 'text-accent-red border-accent-red/20',
  'Memory Inconsistent': 'text-accent-amber border-accent-amber/20',
  'Verified': 'text-accent-green border-accent-green/20',
  'Temporal Anomaly': 'text-accent-purple border-accent-purple/20',
};

export default function ObserverArchive() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  const observers = useMemo(() => generateObservers(100), []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center py-32 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-accent-red/[0.03] rounded-full blur-[150px] pointer-events-none ambient-drift" />

      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent-red font-mono mb-4 block label-flicker">
            Section 06 / Observer Archive
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 tracking-tight">
            Observer <span className="text-accent-red">Archive</span>
          </h2>
          <p className="text-text-muted max-w-xl text-lg leading-relaxed">
            Historical record of previous observer instances.
          </p>
        </motion.div>

        <div className="glass-premium rounded-lg p-4 max-h-[60vh] overflow-y-auto border border-white/[0.04]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {observers.map((observer, index) => (
              <motion.div
                key={observer.id}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                className={`p-3 rounded border ${statusColors[observer.status]} bg-bg-secondary/20 hover:bg-bg-secondary/40 transition-all duration-300 hover-lift`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-text-secondary">
                    Observer #{observer.id}
                  </span>
                  <span className={`text-[10px] uppercase tracking-wider ${statusColors[observer.status].split(' ')[0]}`}>
                    {observer.status === 'Temporal Anomaly' ? '⚠ Anomaly' : observer.status === 'Memory Inconsistent' ? '⚠ Inconsistent' : observer.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-8 gradient-border-static glass-premium rounded-lg p-4"
        >
          <div className="text-sm text-accent-red font-mono flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-accent-red status-dot" />
            <span>
              Total observers analyzed: 7,710,944 — Verified historical continuity: <span className="font-bold">0.000000031%</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
