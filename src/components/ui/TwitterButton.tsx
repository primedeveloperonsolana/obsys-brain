'use client';

import { CONFIG } from '@/lib/config';

export default function TwitterButton() {
  return (
    <a
      href={`https://x.com/${CONFIG.TWITTER_HANDLE.replace('@', '')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-2 px-3 py-1.5 rounded-md bg-bg-tertiary border border-white/10 hover:border-accent-cyan/50 transition-all duration-300"
    >
      <svg
        className="w-3.5 h-3.5 text-text-muted group-hover:text-accent-cyan transition-colors"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
      <span className="text-xs text-text-muted group-hover:text-accent-cyan transition-colors">
        {CONFIG.TWITTER_HANDLE}
      </span>
    </a>
  );
}
