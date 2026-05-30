'use client';

import { motion } from 'motion/react';
import CopyButton from '@/components/ui/CopyButton';
import TwitterButton from '@/components/ui/TwitterButton';

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4"
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between glass-strong rounded-full px-5 sm:px-6 py-2.5 border border-white/[0.04]">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded gradient-border flex items-center justify-center bg-bg-secondary">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="w-3 h-3 rounded-full bg-gradient-to-tr from-accent-cyan to-accent-purple"
            />
          </div>
          <span className="text-sm font-mono font-bold tracking-[0.15em] gradient-text-cyan">
            OBSYS
          </span>
        </div>

        {/* Center - Contract */}
        <div className="hidden md:flex items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.15em] text-text-muted">Contract</span>
          <CopyButton />
        </div>

        {/* Right - Social */}
        <div className="flex items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.15em] text-text-muted hidden sm:block">Social</span>
          <TwitterButton />
        </div>
      </div>
    </motion.header>
  );
}
