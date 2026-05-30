'use client';

import { motion } from 'motion/react';
import { CONFIG } from '@/lib/config';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative py-20 px-6 border-t border-white/[0.04]"
    >
      <div className="absolute inset-0 grid-pattern-dense opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px glow-line" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-6 rounded gradient-border flex items-center justify-center bg-bg-secondary">
                <div className="w-2 h-2 rounded-full bg-gradient-to-tr from-accent-cyan to-accent-purple" />
              </div>
              <span className="text-sm font-mono font-bold tracking-[0.15em] gradient-text-cyan">{CONFIG.PROJECT_NAME}</span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              {CONFIG.PROJECT_FULL_NAME}
              <br />
              <span className="text-text-muted/60">Evaluating observer consistency since 2024.</span>
            </p>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-5 font-mono">Research</div>
            <div className="space-y-3 text-xs text-text-muted">
              <div className="hover:text-accent-cyan transition-colors cursor-pointer group">
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">Boltzmann Brain Paradox</span>
              </div>
              <div className="hover:text-accent-cyan transition-colors cursor-pointer group">
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">Entropy Analysis</span>
              </div>
              <div className="hover:text-accent-cyan transition-colors cursor-pointer group">
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">Observer Measures</span>
              </div>
              <div className="hover:text-accent-cyan transition-colors cursor-pointer group">
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">Quantum Fluctuations</span>
              </div>
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-5 font-mono">References</div>
            <div className="space-y-3 text-xs text-text-muted font-mono">
              <div className="hover:text-accent-cyan transition-colors cursor-pointer group">
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">arXiv:1702.00850</span>
              </div>
              <div className="hover:text-accent-cyan transition-colors cursor-pointer group">
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">arXiv:1308.4686</span>
              </div>
              <div className="hover:text-accent-cyan transition-colors cursor-pointer group">
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">arXiv:0808.3778</span>
              </div>
              <div className="hover:text-accent-cyan transition-colors cursor-pointer group">
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">arXiv:hep-th/0208013</span>
              </div>
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-5 font-mono">System</div>
            <div className="space-y-3 text-xs text-text-muted font-mono">
              <div>Protocol v2.7.1</div>
              <div>Entropy: 2.731 × 10²³</div>
              <div>Observers: 7,710,944</div>
              <div className="flex items-center gap-2 text-accent-green">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-green status-dot" />
                System Online
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[10px] text-text-muted/60 font-mono">
            This is a conceptual art project exploring the Boltzmann Brain paradox.
            Not financial advice. DYOR.
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`https://x.com/${CONFIG.TWITTER_HANDLE.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent-cyan transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
