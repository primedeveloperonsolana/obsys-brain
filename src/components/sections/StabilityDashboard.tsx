'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import MetricCard from '@/components/ui/MetricCard';

function FluctuatingMetric({ label, baseValue, unit, status }: { label: string; baseValue: number; unit: string; status: 'stable' | 'fluctuating' | 'critical' }) {
  const [value, setValue] = useState(baseValue);

  useEffect(() => {
    const interval = setInterval(() => {
      const variation = (Math.random() - 0.5) * baseValue * 0.05;
      setValue(prev => Number((prev + variation).toFixed(4)));
    }, 1500);
    return () => clearInterval(interval);
  }, [baseValue]);

  return (
    <MetricCard
      label={label}
      value={value.toFixed(4)}
      unit={unit}
      status={status}
      fluctuate={status === 'fluctuating'}
    />
  );
}

export default function StabilityDashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });

  const metrics = [
    { label: 'Observer Persistence', baseValue: 99.2341, unit: '%', status: 'fluctuating' as const },
    { label: 'Entropic Stability', baseValue: 2.7312, unit: '×10²³', status: 'stable' as const },
    { label: 'Historical Confidence', baseValue: 0.0000, unit: '%', status: 'critical' as const },
    { label: 'Local Reality Integrity', baseValue: 87.4521, unit: '%', status: 'fluctuating' as const },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center py-32 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-green/[0.03] rounded-full blur-[150px] pointer-events-none ambient-drift" />

      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent-green font-mono mb-4 block label-flicker">
            Section 05 / Reality Monitoring
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 tracking-tight">
            Reality <span className="gradient-text-green">Stability</span> Dashboard
          </h2>
          <p className="text-text-muted max-w-xl text-lg leading-relaxed">
            Real-time monitoring of observer-local reality parameters.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <FluctuatingMetric {...metric} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="gradient-border glass-premium rounded-lg p-6 font-mono text-xs space-y-3"
        >
          <div className="text-text-muted mb-4 uppercase tracking-[0.2em] font-mono">System Log</div>
          <div className="flex gap-3 items-start">
            <span className="text-text-muted flex-shrink-0">[14:32:07]</span>
            <span className="text-accent-cyan">Entropy gradient within normal parameters</span>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-text-muted flex-shrink-0">[14:32:04]</span>
            <span className="text-accent-amber">Historical confidence drop detected: 0.000000031%</span>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-text-muted flex-shrink-0">[14:31:58]</span>
            <span className="text-text-muted">Quantum state collapse observed in local subsystem</span>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-text-muted flex-shrink-0">[14:31:52]</span>
            <span className="text-accent-green">Observer persistence maintained across measurement</span>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-text-muted flex-shrink-0">[14:31:47]</span>
            <span className="text-accent-red">WARNING: Temporal inconsistency in memory buffer</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
