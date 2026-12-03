'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ArrowRight, Leaf, RotateCcw, Sparkles } from 'lucide-react';
import { formatPrice } from '@/lib/pricing';
import type { Product } from '@/lib/products';

type Props = { product: Product; onEnquire: (name: string) => void; peek?: boolean };

/**
 * Two-sided product card. Mouse users flip it by hovering; touch and keyboard
 * users flip it with the front button. The hidden face is inert so focus and
 * screen readers only ever reach the side that is showing. Embla swallows the
 * click that ends a drag, so swiping the carousel never flips a card.
 */
export function ProductFlipCard({ product, onEnquire, peek = false }: Props) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [peekDone, setPeekDone] = useState(false);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const flipped = hovered || pinned;
  const price = product.price === undefined ? 'Enquire for pricing' : formatPrice(product.price);
  const title = `${product.name} Powder`;

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Hover intent: ignore pointers that are dragging the carousel or just passing through.
  function pointerEnter(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || event.buttons !== 0) return;
    setPeekDone(true);
    hoverTimer.current = window.setTimeout(() => setHovered(true), 140);
  }

  function pointerLeave(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(hoverTimer.current);
    setHovered(false);
    setPinned(false);
  }

  function setFlip(next: boolean) {
    setPeekDone(true);
    setPinned(next);
    if (!next) setHovered(false);
    // The face that had focus becomes inert, so hand focus to the face now showing.
    requestAnimationFrame(() => (next ? backButton : frontButton).current?.focus({ preventScroll: true }));
  }

  return (
    <article
      className={`flip-card${flipped ? ' is-flipped' : ''}${peek && !peekDone && !flipped ? ' is-peeking' : ''}`}
      style={{ '--product-color': product.color } as CSSProperties}
      onPointerEnter={pointerEnter}
      onPointerLeave={pointerLeave}
      aria-label={title}
    >
      <div className="flip-card-inner" onAnimationEnd={event => { if (event.target === event.currentTarget) setPeekDone(true); }}>
        <div className="flip-face flip-front" inert={flipped} aria-hidden={flipped}>
          <span className="product-category">{product.category}</span>
          <span className="flip-hint" aria-hidden="true"><RotateCcw size={15} /></span>
          <div className="flip-visual">
            <span className="flip-glow" aria-hidden="true" />
            <img src={`/products/${product.file}.webp`} alt={`PowderKing ${title} jar`} loading="lazy" width={960} height={1200} draggable={false} />
          </div>
          <div className="flip-front-copy">
            <div className="product-title"><h3>{title}</h3><Leaf size={18} aria-hidden="true" /></div>
            <p>{product.note}</p>
            <div className="flip-front-footer">
              <span className="product-price">{price}</span>
              <span className="flip-more">Details <ArrowRight size={14} aria-hidden="true" /></span>
            </div>
          </div>
          <button ref={frontButton} type="button" className="flip-trigger" onClick={() => setFlip(true)} aria-label={`Show details for ${title}`} />
        </div>

        <div className="flip-face flip-back" inert={!flipped} aria-hidden={!flipped}>
          <div className="flip-back-top">
            <span className="flip-back-category"><Sparkles size={13} aria-hidden="true" />{product.category}</span>
            <button ref={backButton} type="button" className="flip-back-close" onClick={() => setFlip(false)} aria-label={`Show ${title} jar`}><RotateCcw size={16} /></button>
          </div>
          <span className="flip-back-orb" aria-hidden="true" />
          <h3>{title}</h3>
          <p>{product.description}</p>
          <ul className="flip-uses" aria-label="Popular uses">
            {product.uses.map(use => <li key={use}>{use}</li>)}
          </ul>
          <div className="flip-back-footer">
            <div><small>Price</small><strong>{price}</strong></div>
            <button type="button" className="flip-enquire" onClick={() => onEnquire(title)}>Enquire <ArrowRight size={15} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </article>
  );
}
