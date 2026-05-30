'use client';

import { useRef, useEffect } from 'react';

interface Shape {
  x: number;
  y: number;
  size: number;
  rotation: number;
  speed: number;
  driftX: number;
  driftY: number;
  phase: number;
  type: 'hexagon' | 'triangle' | 'circle';
  opacity: number;
}

export default function FloatingShapes() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;
    const shapes: Shape[] = [];
    const count = 8;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function init() {
      if (!canvas) return;
      shapes.length = 0;
      const types: Shape['type'][] = ['hexagon', 'triangle', 'circle'];
      for (let i = 0; i < count; i++) {
        shapes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: 20 + Math.random() * 30,
          rotation: Math.random() * Math.PI * 2,
          speed: 0.002 + Math.random() * 0.005,
          driftX: (Math.random() - 0.5) * 0.3,
          driftY: (Math.random() - 0.5) * 0.2 - 0.1,
          phase: Math.random() * Math.PI * 2,
          type: types[Math.floor(Math.random() * types.length)],
          opacity: 0.04 + Math.random() * 0.04,
        });
      }
    }

    function drawHexagon(x: number, y: number, size: number, rotation: number) {
      if (!ctx) return;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = rotation + (i * Math.PI * 2) / 6 - Math.PI / 6;
        const px = x + size * Math.cos(angle);
        const py = y + size * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function drawTriangle(x: number, y: number, size: number, rotation: number) {
      if (!ctx) return;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const angle = rotation - Math.PI / 2 + (i * Math.PI * 2) / 3;
        const px = x + size * Math.cos(angle);
        const py = y + size * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function drawCircle(x: number, y: number, size: number) {
      if (!ctx) return;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
    }

    function animate() {
      if (!ctx || !canvas) return;
      time += 0.01;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of shapes) {
        s.x += s.driftX + Math.sin(time * 0.5 + s.phase) * 0.15;
        s.y += s.driftY + Math.cos(time * 0.3 + s.phase) * 0.1;
        s.rotation += s.speed;

        // Wrap around
        if (s.x < -s.size * 2) s.x = canvas.width + s.size * 2;
        if (s.x > canvas.width + s.size * 2) s.x = -s.size * 2;
        if (s.y < -s.size * 2) s.y = canvas.height + s.size * 2;
        if (s.y > canvas.height + s.size * 2) s.y = -s.size * 2;

        const alpha = s.opacity * (0.7 + Math.sin(time + s.phase) * 0.3);
        ctx.strokeStyle = `rgba(0, 204, 255, ${alpha})`;
        ctx.lineWidth = 0.5;

        switch (s.type) {
          case 'hexagon':
            drawHexagon(s.x, s.y, s.size, s.rotation);
            break;
          case 'triangle':
            drawTriangle(s.x, s.y, s.size, s.rotation);
            break;
          case 'circle':
            drawCircle(s.x, s.y, s.size * 0.6);
            break;
        }
        ctx.stroke();
      }

      animationId = requestAnimationFrame(animate);
    }

    resize();
    init();
    animate();
    window.addEventListener('resize', () => { resize(); init(); });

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
