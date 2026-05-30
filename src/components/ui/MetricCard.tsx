'use client';

import { useState, useEffect } from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  status?: 'stable' | 'fluctuating' | 'critical' | 'verified' | 'unverified';
  fluctuate?: boolean;
}

export default function MetricCard({ label, value, unit, status = 'stable', fluctuate = false }: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (!fluctuate) return;
    const interval = setInterval(() => {
      const num = parseFloat(value);
      if (!isNaN(num)) {
        const variation = (Math.random() - 0.5) * 0.02;
        setDisplayValue((num + variation).toFixed(4));
        setFlash(true);
        setTimeout(() => setFlash(false), 300);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [value, fluctuate]);

  const statusColors = {
    stable: 'text-accent-cyan',
    fluctuating: 'text-accent-amber',
    critical: 'text-accent-red',
    verified: 'text-accent-green',
    unverified: 'text-text-muted',
  };

  const badgeColors = {
    stable: 'bg-accent-green',
    fluctuating: 'bg-accent-amber',
    critical: 'bg-accent-red',
    verified: 'bg-accent-green',
    unverified: 'bg-text-muted',
  };

  const statusGlow = {
    stable: 'shadow-[0_0_12px_rgba(0,204,255,0.05)]',
    fluctuating: 'shadow-[0_0_12px_rgba(245,158,11,0.05)]',
    critical: 'shadow-[0_0_12px_rgba(255,68,68,0.05)]',
    verified: 'shadow-[0_0_12px_rgba(0,204,136,0.05)]',
    unverified: '',
  };

  return (
    <div className={`gradient-border-static glass-premium rounded-lg p-6 hover:border-accent-cyan/15 transition-all duration-400 premium-card ${statusGlow[status]}`}>
      <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-3 font-mono">{label}</div>
      <div className={`text-3xl font-mono font-bold ${statusColors[status]} ${flash ? 'opacity-60' : 'opacity-100'} transition-all duration-300`}>
        {displayValue}
        {unit && <span className="text-sm ml-1 text-text-muted">{unit}</span>}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${badgeColors[status]} status-dot`} />
        <span className="text-[10px] uppercase tracking-[0.15em] text-text-muted font-mono">{status}</span>
      </div>
    </div>
  );
}
