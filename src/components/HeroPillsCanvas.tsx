import { useEffect, useRef } from 'react';

interface Pill {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  length: number;
  radius: number;
  depth: number;
  colorA: string;
  colorB: string;
  phase: number;
}

const PALETTE: Array<[string, string]> = [
  ['#4f46e5', '#ffffff'],
  ['#0d9488', '#eef2ff'],
  ['#6366f1', '#ccfbf1'],
  ['#14b8a6', '#ffffff'],
  ['#4338ca', '#e0e7ff'],
  ['#0f766e', '#c7d2fe'],
];

export default function HeroPillsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let pills: Pill[] = [];

    const createPills = (w: number, h: number): Pill[] => {
      const count = w < 768 ? 5 : 6;
      return Array.from({ length: count }, (_, i) => {
        const depth = 0.65 + Math.random() * 0.55;
        const [colorA, colorB] = PALETTE[i % PALETTE.length];
        return {
          x: ((i + 0.5) / count) * w + (Math.random() - 0.5) * 60,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25 * depth,
          vy: (-0.14 - Math.random() * 0.2) * depth,
          angle: Math.random() * Math.PI * 2,
          vAngle: (Math.random() - 0.5) * 0.006,
          length: (28 + Math.random() * 14) * depth,
          radius: (8.5 + Math.random() * 3.5) * depth,
          depth,
          colorA,
          colorB,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pills = createPills(width, height);
    };

    const drawCapsule = (pill: Pill, time: number) => {
      const r = pill.radius;
      const halfBody = pill.length * 0.5;
      const swayX = Math.sin(time * 0.0012 + pill.phase) * 0.4;

      ctx.save();
      ctx.translate(pill.x + swayX, pill.y);
      ctx.rotate(pill.angle);
      ctx.globalAlpha = 0.32 + pill.depth * 0.25;

      // Soft shadow
      ctx.shadowColor = 'rgba(0, 71, 123, 0.16)';
      ctx.shadowBlur = 12 * pill.depth;
      ctx.shadowOffsetY = 5 * pill.depth;

      // Left half of capsule
      ctx.beginPath();
      ctx.arc(-halfBody, 0, r, Math.PI * 0.5, Math.PI * 1.5);
      ctx.lineTo(0, -r);
      ctx.lineTo(0, r);
      ctx.closePath();
      ctx.fillStyle = pill.colorA;
      ctx.fill();

      // Right half of capsule
      ctx.shadowColor = 'transparent';
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(halfBody, -r);
      ctx.arc(halfBody, 0, r, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.lineTo(0, r);
      ctx.closePath();
      ctx.fillStyle = pill.colorB;
      ctx.fill();

      // Subtle glossy highlight along top edge
      ctx.beginPath();
      ctx.roundRect(-halfBody * 0.85, -r * 0.62, pill.length * 0.85, r * 0.34, r * 0.2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.fill();

      // Center seam
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(0, r);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const pill of pills) {
        if (!prefersReducedMotion) {
          pill.x += pill.vx;
          pill.y += pill.vy;
          pill.angle += pill.vAngle;

          if (pill.y < -60) {
            pill.y = height + 60;
            pill.x = Math.random() * width;
          }
          if (pill.x < -60) pill.x = width + 60;
          if (pill.x > width + 60) pill.x = -60;
        }
        drawCapsule(pill, time);
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    resize();
    animationId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
    />
  );
}
