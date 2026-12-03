'use client';

import { useRef, useState, type ReactNode } from 'react';
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue,
} from 'framer-motion';

const ease = [.22, 1, .36, 1] as const;

/* ------------------------------------------------------------------ RevealLines
 * Heading lines that rise from behind a mask when scrolled into view. The
 * observer sits on the (unclipped) mask, not on the text: the text starts
 * pushed outside its overflow-hidden mask, so it would never count as visible. */
export function RevealLines({ lines, delay = 0 }: { lines: ReactNode[]; delay?: number }) {
  return (
    <>
      {lines.map((line, i) => (
        <motion.span className="reveal-line" key={i} initial="hidden" whileInView="show" viewport={{ once: true, amount: .5 }}>
          <motion.span
            className="reveal-line-inner"
            variants={{ hidden: { y: '115%' }, show: { y: 0, transition: { duration: .9, delay: delay + i * .1, ease } } }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ Magnetic
 * Gently pulls its child toward a mouse pointer; springs back on leave. */
export function Magnetic({ children, strength = .3 }: { children: ReactNode; strength?: number }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: .4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: .4 });
  if (reduced) return <>{children}</>;
  return (
    <motion.span
      className="magnetic"
      style={{ x, y }}
      onPointerMove={event => {
        if (event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left - box.width / 2) * strength);
        y.set((event.clientY - box.top - box.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ ScrollWords
 * A statement whose words light up one by one as it scrolls through the viewport. */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return <motion.span className="scroll-word" style={{ opacity, y }}>{children}</motion.span>;
}

export function ScrollWords({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start .85', 'end .5'] });
  const words = text.split(' ');
  const isHighlight = (word: string) => highlight.some(h => word.toLowerCase().replace(/[^a-z]/g, '') === h);
  if (reduced) {
    return <p ref={ref} className="scroll-words">{words.map((w, i) => <span key={i} className={isHighlight(w) ? 'scroll-word is-highlight' : 'scroll-word'}>{w} </span>)}</p>;
  }
  return (
    <p ref={ref} className="scroll-words">
      {words.map((word, i) => {
        const start = i / words.length;
        return (
          <span key={i} className={isHighlight(word) ? 'is-highlight' : undefined}>
            <Word progress={scrollYProgress} range={[start, start + 1 / words.length]}>{word}</Word>{' '}
          </span>
        );
      })}
    </p>
  );
}

/* ------------------------------------------------------------------ VelocityMarquee
 * Endless strip that drifts on its own and surges/leans with scroll velocity. */
const wrap = (min: number, max: number, v: number) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };

export function VelocityMarquee({ children, speed = 2.2 }: { children: ReactNode; speed?: number }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(velocity, [-2500, 2500], [7, -7]);
  const x = useTransform(base, v => `${wrap(-50, 0, v)}%`);
  const direction = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (reduced || paused) return;
    let move = direction.current * speed * (delta / 1000);
    const b = boost.get();
    if (b < 0) direction.current = 1; else if (b > 0) direction.current = -1;
    move += direction.current * Math.abs(move) * Math.abs(b);
    base.set(base.get() + move);
  });

  return (
    <motion.div className="values-track" style={reduced ? undefined : { x, skewX }} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} aria-hidden="true">
      {children}
      {children}
    </motion.div>
  );
}
