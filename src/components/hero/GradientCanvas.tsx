'use client';

import { useRef, useEffect } from 'react';

export default function GradientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function drawOrb(cx: number, cy: number, r: number, color1: string, color2: string, t: number) {
      if (!ctx || !canvas) return;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, color1);
      grad.addColorStop(0.5, color2);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function animate() {
      if (!ctx || !canvas) return;
      time += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Large background orbs
      const w = canvas.width;
      const h = canvas.height;

      // Orb 1 - cyan, slowly drifting
      const x1 = w * 0.3 + Math.sin(time * 0.4) * w * 0.15;
      const y1 = h * 0.3 + Math.cos(time * 0.5) * h * 0.1;
      drawOrb(x1, y1, w * 0.35, 'rgba(0, 204, 255, 0.08)', 'rgba(0, 204, 255, 0.02)', time);

      // Orb 2 - purple
      const x2 = w * 0.7 + Math.sin(time * 0.3 + 2) * w * 0.12;
      const y2 = h * 0.6 + Math.cos(time * 0.4 + 1) * h * 0.15;
      drawOrb(x2, y2, w * 0.3, 'rgba(124, 58, 237, 0.06)', 'rgba(124, 58, 237, 0.01)', time);

      // Orb 3 - blue
      const x3 = w * 0.5 + Math.sin(time * 0.2 + 4) * w * 0.2;
      const y3 = h * 0.8 + Math.cos(time * 0.3 + 3) * h * 0.1;
      drawOrb(x3, y3, w * 0.25, 'rgba(0, 102, 255, 0.05)', 'rgba(0, 102, 255, 0.01)', time);

      // Connecting glow lines between orbs
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.closePath();
      ctx.strokeStyle = `rgba(0, 204, 255, ${0.03 + Math.sin(time) * 0.01})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      animationId = requestAnimationFrame(animate);
    }

    resize();
    animate();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
