'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Leaf, Pause, Play, Sprout, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice, getProductPrice } from '@/lib/pricing';

type Product = { name: string; file: string; category: string; note: string; color: string };

export function Hero({ products }: { products: Product[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();
  const stopped = paused || hovered || focused || !!reduced;
  const product = products[active];
  const price = getProductPrice(product.name);

  useEffect(() => {
    if (stopped) return;
    const timer = setInterval(() => setActive(index => (index + 1) % products.length), 6500);
    return () => clearInterval(timer);
  }, [stopped, products.length]);

  function select(index: number) {
    setActive((index + products.length) % products.length);
    setPaused(true);
  }

  const entrance = { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: .8 } };

  return (
    <section className="pk-hero" aria-labelledby="hero-heading">
      <div className="pk-hero-copy">
        <motion.div {...entrance} className="pk-hero-kicker"><span /> PURE HARVEST. PREMIUM POWDERS.</motion.div>
        <motion.h1 {...entrance} transition={{ duration: .8, delay: .08 }} id="hero-heading">
          The finest<br />of <em>nature.</em><br /><span>In every spoon.</span>
        </motion.h1>
        <motion.p {...entrance} transition={{ duration: .8, delay: .16 }} className="pk-hero-description">
          Vibrant flavour. Beautifully preserved.<br className="pk-desktop-break" /> Discover thoughtfully crafted vegetable, spice and botanical powders, rooted in the goodness of Indian farms.
        </motion.p>
        <motion.div {...entrance} transition={{ duration: .8, delay: .24 }} className="pk-hero-actions">
          <Button asChild><a href="#collection">Discover our powders</a></Button>
          <a href="#story" className="pk-hero-story">Our story <span className="pk-link-line" /></a>
        </motion.div>
        <motion.div {...entrance} transition={{ duration: .8, delay: .32 }} className="pk-hero-origin">
          <span className="pk-origin-symbol"><Sprout size={24} strokeWidth={1.3} /></span>
          <p>From Indian farms.<br /><strong>Made for everyday possibilities.</strong></p>
        </motion.div>
      </div>

      <div
        className="pk-hero-showcase"
        style={{ '--hero-accent': product.color } as CSSProperties}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured PowderKing powders"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') { event.preventDefault(); select(active + 1); }
          if (event.key === 'ArrowLeft') { event.preventDefault(); select(active - 1); }
        }}
      >
        <div className="pk-showcase-backdrop" aria-hidden="true"><div className="pk-halo" /><span className="pk-backdrop-word">HARVEST</span></div>
        <div className="pk-showcase-topline"><span>THE POWDERKING COLLECTION</span><span>GROWN WITH PURPOSE</span></div>
        <div className="pk-hero-seal" aria-hidden="true"><Sun size={24} strokeWidth={1.2} /><span>PURE BY<br />NATURE</span><span className="pk-seal-star">✦</span></div>
        <span className="pk-botanical pk-botanical-left" aria-hidden="true"><Leaf /></span>
        <span className="pk-botanical pk-botanical-right" aria-hidden="true"><Sprout /></span>
        <div className="pk-jar-scene">
          <div className="pk-product-ground" aria-hidden="true" />
          <AnimatePresence initial={false} mode="popLayout">
            <motion.img
              key={`left-${active}`}
              className="pk-side-jar pk-side-jar-left"
              src={`/products/${products[(active + products.length - 1) % products.length].file}.png`}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, x: -18, rotate: -14 }}
              animate={{ opacity: .72, x: 0, rotate: -14 }}
              exit={{ opacity: 0 }}
              transition={{ duration: .55 }}
            />
            <motion.img
              key={`right-${active}`}
              className="pk-side-jar pk-side-jar-right"
              src={`/products/${products[(active + 1) % products.length].file}.png`}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, x: 18, rotate: 13 }}
              animate={{ opacity: .72, x: 0, rotate: 13 }}
              exit={{ opacity: 0 }}
              transition={{ duration: .55 }}
            />
            <motion.img
              key={`main-${active}`}
              className="pk-main-jar"
              src={`/products/${product.file}.png`}
              alt={`PowderKing ${product.name} Powder jar`}
              fetchPriority={active === 0 ? 'high' : 'auto'}
              initial={{ opacity: 0, y: 22, rotate: 2, scale: .96 }}
              animate={{ opacity: 1, y: 0, rotate: -5, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: .97 }}
              transition={{ duration: .65, ease: [.22, 1, .36, 1] }}
            />
          </AnimatePresence>
          <div className="pk-small-label"><Leaf size={16} strokeWidth={1.4} /><span>A little powder.<br /><em>A world of possibility.</em></span></div>
        </div>
        <div className="pk-feature-card">
          <div className="pk-feature-meta"><span className="pk-feature-category">{product.category}</span><span className="pk-feature-count">{String(active + 1).padStart(2, '0')} <span>/ {String(products.length).padStart(2, '0')}</span></span></div>
          <div className="pk-feature-content">
            <div aria-live={stopped ? 'polite' : 'off'} aria-atomic="true"><h2>{product.name} Powder</h2><p>{product.note}</p><span className="pk-feature-price">{price === undefined ? 'Enquire for pricing' : formatPrice(price)}</span></div>
            <div className="pk-feature-controls">
              <button type="button" onClick={() => select(active - 1)} aria-label="Previous featured powder"><ChevronLeft size={19} /></button>
              <button type="button" onClick={() => select(active + 1)} aria-label="Next featured powder"><ChevronRight size={19} /></button>
            </div>
          </div>
          <div className="pk-product-selector" aria-label="Choose a featured powder">
            {products.map((item, index) => <button type="button" key={item.file} onClick={() => select(index)} className={index === active ? 'is-active' : ''} aria-label={`Show ${item.name} Powder`} aria-pressed={index === active}><span /><span className="pk-selector-name">{item.name}</span></button>)}
            {!reduced && <button type="button" className="pk-carousel-play" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play featured carousel' : 'Pause featured carousel'}>{paused ? <Play size={13} /> : <Pause size={13} />}</button>}
          </div>
        </div>
      </div>
      <div className="pk-hero-footnote"><span>VEGETABLES <i /> SPICES <i /> BOTANICALS</span><a href="#collection">Find your everyday essential</a></div>
    </section>
  );
}
