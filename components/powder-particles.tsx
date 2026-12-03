'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

type Particle = { x: number; y: number; r: number; vy: number; sway: number; phase: number; alpha: number; color: string };

/**
 * Drifting "powder dust" behind the hero jars. New motes take the current
 * accent colour, so the dust gently changes hue with the featured product.
 * Sleeps while off-screen or in a background tab; off for reduced motion.
 */
export function PowderParticles({ color, count = 46 }: { color: string; count?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const accent = useRef(color);
  const reduced = useReducedMotion();
  accent.current = color;

  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext('2d');
    if (!node || !ctx || reduced) return;

    let width = 0, height = 0, frame = 0, visible = true, last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const spawn = (anywhere: boolean): Particle => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 10,
      r: 1 + Math.random() * 2.8,
      vy: 8 + Math.random() * 20,
      sway: 6 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      alpha: .3 + Math.random() * .55,
      color: accent.current,
    });

    const resize = () => {
      const box = node.getBoundingClientRect();
      width = box.width; height = box.height;
      node.width = Math.round(width * dpr); node.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const particles = Array.from({ length: count }, () => spawn(true));

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.vy * dt;
        p.phase += dt * .9;
        if (p.y < -10) particles[i] = spawn(false);
        const fade = Math.min(1, p.y / (height * .35));
        ctx.globalAlpha = p.alpha * Math.max(0, fade);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x + Math.sin(p.phase) * p.sway, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => { if (!frame && visible && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else stop(); });
    const ro = new ResizeObserver(resize);
    const onVisibility = () => (document.hidden ? stop() : start());
    io.observe(node); ro.observe(node);
    document.addEventListener('visibilitychange', onVisibility);
    start();
    return () => { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', onVisibility); };
  }, [count, reduced]);

  return <canvas ref={canvas} className="powder-particles" aria-hidden="true" />;
}
