'use client';

import { useRef, useEffect } from 'react';

const equations = [
  'S = k_B ln(\u03A9)',
  'P ~ exp(-\u0394S/k_B)',
  'dS/dt \u2265 0',
  't_BB ~ 10^(10^50)',
  'T_H = H/(2\u03C0k_B)',
  'P(E) = (1/Z)e^(-E/k_BT)',
  '\u03C8 = Ae^(ikx)',
  'E = mc\u00B2',
  '\u0394x\u0394p \u2265 \u0127/2',
  'S = -k\u2098\u209C ln P',
  'G_\u03BC\u03BD = 8\u03C0G T_\u03BC\u03BD',
  'F = ma',
];

interface FloatingEquation {
  text: string;
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  opacity: number;
  size: number;
  phase: number;
}

export default function Equations() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;
    const floatingEquations: FloatingEquation[] = [];
    const numEquations = 10;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createEquations() {
      if (!canvas) return;
      floatingEquations.length = 0;
      for (let i = 0; i < numEquations; i++) {
        floatingEquations.push({
          text: equations[Math.floor(Math.random() * equations.length)],
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          speedX: (Math.random() - 0.5) * 0.2,
          speedY: (Math.random() - 0.5) * 0.15,
          opacity: Math.random() * 0.12 + 0.03,
          size: Math.random() * 10 + 9,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    function animate() {
      if (!ctx || !canvas) return;
      time += 0.008;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      floatingEquations.forEach((eq) => {
        eq.x += eq.speedX + Math.sin(time + eq.phase) * 0.08;
        eq.y += eq.speedY + Math.cos(time * 0.7 + eq.phase) * 0.05;

        if (eq.x < -120) eq.x = canvas.width + 120;
        if (eq.x > canvas.width + 120) eq.x = -120;
        if (eq.y < -50) eq.y = canvas.height + 50;
        if (eq.y > canvas.height + 50) eq.y = -50;

        const fade = 0.6 + 0.4 * Math.sin(time * 0.5 + eq.phase);

        ctx.font = `${eq.size}px 'Courier New', monospace`;
        ctx.fillStyle = `rgba(0, 204, 255, ${eq.opacity * fade})`;
        ctx.fillText(eq.text, eq.x, eq.y);
      });

      animationId = requestAnimationFrame(animate);
    }

    resize();
    createEquations();
    animate();

    window.addEventListener('resize', () => {
      resize();
      createEquations();
    });

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}
