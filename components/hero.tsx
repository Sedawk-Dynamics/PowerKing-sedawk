'use client';

import { useEffect, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Leaf, Pause, Play, Sprout, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { introDelay } from '@/components/intro-loader';
import { Magnetic } from '@/components/motion-kit';
import { PowderParticles } from '@/components/powder-particles';
import { RotatingSeal } from '@/components/rotating-seal';
import { formatPrice } from '@/lib/pricing';
import type { Product } from '@/lib/products';

const ease = [.22, 1, .36, 1] as const;

/** One headline line that slides up from behind a mask. */
function Line({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="pk-line">
      <motion.span className="pk-line-inner" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: .9, delay, ease }}>{children}</motion.span>
    </span>
  );
}

export function Hero({ products }: { products: Product[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  // Hold the entrance while the first-visit curtain lifts (0 on repeat visits).
  const [wait] = useState(introDelay);
  const reduced = useReducedMotion();
  const stopped = paused || hovered || focused || !!reduced;
  const product = products[active];
  const price = product.price;

  // Pointer parallax: layers drift at different depths around the jars. The jars
  // themselves stay unwrapped: they rely on mix-blend-mode against the backdrop,
  // and a transformed wrapper would isolate the blend and reveal their white canvas.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 18 });
  const sy = useSpring(py, { stiffness: 80, damping: 18 });
  const labelX = useTransform(sx, v => v * 22);
  const labelY = useTransform(sy, v => v * 14);
  const backX = useTransform(sx, v => v * -26);
  const backY = useTransform(sy, v => v * -16);
  const sealX = useTransform(sx, v => v * 34);
  const sealY = useTransform(sy, v => v * 22);

  useEffect(() => {
    if (stopped) return;
    const timer = setInterval(() => setActive(index => (index + 1) % products.length), 6500);
    return () => clearInterval(timer);
  }, [stopped, products.length]);

  function select(index: number) {
    setActive((index + products.length) % products.length);
    setPaused(true);
  }

  function track(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width - .5);
    py.set((event.clientY - box.top) / box.height - .5);
  }

  const entrance = (delay: number) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: .8, delay: wait + delay, ease } });
  const side = (offset: number) => products[(active + offset + products.length) % products.length];

  return (
    <section className="pk-hero" aria-labelledby="hero-heading">
      <div className="pk-hero-copy">
        <motion.div {...entrance(0)} className="pk-hero-kicker"><span /> PURE HARVEST. PREMIUM POWDERS.</motion.div>
        <h1 id="hero-heading">
          <Line delay={wait + .1}>The finest</Line>
          <Line delay={wait + .22}>of <em>nature.</em></Line>
          <Line delay={wait + .34}><span className="pk-h1-small">In every spoon.</span></Line>
        </h1>
        <motion.p {...entrance(.5)} className="pk-hero-description">
          Vibrant flavour. Beautifully preserved.<br className="pk-desktop-break" /> Discover thoughtfully crafted vegetable, spice and botanical powders, rooted in the goodness of Indian farms.
        </motion.p>
        <motion.div {...entrance(.6)} className="pk-hero-actions">
          <Magnetic><Button asChild className="button-shine"><a href="#collection">Discover our powders <ArrowRight size={16} className="button-arrow" aria-hidden="true" /></a></Button></Magnetic>
          <a href="#story" className="pk-hero-story">Our story <span className="pk-link-line" /></a>
        </motion.div>
        <motion.div {...entrance(.7)} className="pk-hero-origin">
          <span className="pk-origin-symbol"><Sprout size={24} strokeWidth={1.3} /></span>
          <p>From Indian farms.<br /><strong>Made for everyday possibilities.</strong></p>
        </motion.div>
      </div>

      <motion.div
        className="pk-hero-showcase"
        style={{ '--hero-accent': product.color } as CSSProperties}
        initial={{ opacity: 0, scale: .97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: wait + .15, ease }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured PowderKing powders"
        onPointerMove={track}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); px.set(0); py.set(0); }}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') { event.preventDefault(); select(active + 1); }
          if (event.key === 'ArrowLeft') { event.preventDefault(); select(active - 1); }
        }}
      >
        <div className="pk-showcase-backdrop" aria-hidden="true">
          <div className="pk-accent-glow" />
          <PowderParticles color={product.color} />
          <motion.div className="pk-halo" style={{ x: backX, y: backY }} />
          <motion.span className="pk-backdrop-word" style={{ x: backX }}>HARVEST</motion.span>
        </div>
        <div className="pk-showcase-topline"><span>THE POWDERKING COLLECTION</span><span>GROWN WITH PURPOSE</span></div>
        <motion.div className="pk-hero-seal" style={{ x: sealX, y: sealY }}>
          <RotatingSeal text="PURE BY NATURE ✦ PURE BY NATURE ✦ " icon={<Sun size={22} strokeWidth={1.2} />} />
        </motion.div>
        <motion.span className="pk-botanical pk-botanical-left" aria-hidden="true" style={{ x: sealX, y: sealY }}><Leaf /></motion.span>
        <motion.span className="pk-botanical pk-botanical-right" aria-hidden="true" style={{ x: backX, y: backY }}><Sprout /></motion.span>
        <div className="pk-jar-scene">
          <div className="pk-product-ground" aria-hidden="true" />
          <AnimatePresence initial={false} mode="popLayout">
            <motion.img
              key={`left-${active}`}
              className="pk-side-jar pk-side-jar-left"
              src={`/products/${side(-1).file}.webp`}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, x: 30, rotate: -4 }}
              animate={{ opacity: .72, x: 0, rotate: -14 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: .6, ease }}
            />
            <motion.img
              key={`right-${active}`}
              className="pk-side-jar pk-side-jar-right"
              src={`/products/${side(1).file}.webp`}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, x: 40, rotate: 22 }}
              animate={{ opacity: .72, x: 0, rotate: 13 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: .6, ease }}
            />
            <motion.img
              key={`main-${active}`}
              className="pk-main-jar"
              src={`/products/${product.file}.webp`}
              alt={`PowderKing ${product.name} Powder jar`}
              fetchPriority={active === 0 ? 'high' : 'auto'}
              initial={{ opacity: 0, y: 40, rotate: 6, scale: .9 }}
              animate={{ opacity: 1, y: 0, rotate: -5, scale: 1 }}
              exit={{ opacity: 0, y: -24, rotate: -12, scale: .94 }}
              transition={{ duration: .75, ease }}
            />
          </AnimatePresence>
          <motion.div className="pk-small-label" style={{ x: labelX, y: labelY }}><Leaf size={16} strokeWidth={1.4} /><span>A little powder.<br /><em>A world of possibility.</em></span></motion.div>
        </div>
        <div className="pk-feature-card">
          <div className="pk-feature-meta"><span className="pk-feature-category">{product.category}</span><span className="pk-feature-count">{String(active + 1).padStart(2, '0')} <span>/ {String(products.length).padStart(2, '0')}</span></span></div>
          <div className="pk-feature-content">
            <div aria-live={stopped ? 'polite' : 'off'} aria-atomic="true" className="pk-feature-text">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={product.file} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3 }}>
                  <h2>{product.name} Powder</h2><p>{product.note}</p><span className="pk-feature-price">{price === undefined ? 'Enquire for pricing' : formatPrice(price)}</span>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="pk-feature-controls">
              <button type="button" onClick={() => select(active - 1)} aria-label="Previous featured powder"><ChevronLeft size={19} /></button>
              <button type="button" onClick={() => select(active + 1)} aria-label="Next featured powder"><ChevronRight size={19} /></button>
            </div>
          </div>
          <div className="pk-product-selector" aria-label="Choose a featured powder">
            {products.map((item, index) => (
              <button type="button" key={item.file} onClick={() => select(index)} className={index === active ? 'is-active' : ''} aria-label={`Show ${item.name} Powder`} aria-pressed={index === active}>
                <span className="pk-selector-bar">{index === active && !stopped && <span key={active} className="pk-selector-timer" />}</span>
                <span className="pk-selector-name">{item.name}</span>
              </button>
            ))}
            {!reduced && <button type="button" className="pk-carousel-play" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play featured carousel' : 'Pause featured carousel'}>{paused ? <Play size={13} /> : <Pause size={13} />}</button>}
          </div>
        </div>
      </motion.div>
      <div className="pk-hero-footnote"><span>VEGETABLES <i /> SPICES <i /> BOTANICALS</span><a href="#collection">Find your everyday essential</a></div>
    </section>
  );
}
