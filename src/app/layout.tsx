'use client';

import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { useEffect } from 'react';
import Lenis from 'lenis';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <title>OBSYS | Observer Consistency Analysis System</title>
        <meta name="description" content="Evaluating the statistical legitimacy of your continuous existence." />
      </head>
      <body className="min-h-full bg-bg-primary text-text-primary" suppressHydrationWarning>
        <div className="noise-overlay" />
        <div className="scanline-overlay" />
        {children}
      </body>
    </html>
  );
}
