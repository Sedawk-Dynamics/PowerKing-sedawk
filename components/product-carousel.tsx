'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductFlipCard } from '@/components/product-flip-card';
import type { Product } from '@/lib/products';

export function ProductCarousel({ products, onEnquire }: { products: Product[]; onEnquire: (name: string) => void }) {
  const [ref, api] = useEmblaCarousel({ loop: true, align: 'start' });
  const [index, setIndex] = useState(0);
  const [peek, setPeek] = useState(false);
  const select = useCallback(() => { if (api) setIndex(api.selectedScrollSnap()); }, [api]);

  useEffect(() => {
    if (!api) return;
    select();
    api.on('select', select).on('reInit', select);
    return () => { api.off('select', select).off('reInit', select); };
  }, [api, select]);

  const pad = (value: number) => String(value).padStart(2, '0');

  return (
    <>
      <div className="carousel" ref={ref} role="region" aria-roledescription="carousel" aria-label="PowderKing products">
        <div className="carousel-track">
          {products.map((product, i) => (
            <div className="product-slide" key={product.file} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${products.length}`}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .3 }}
                transition={{ duration: .8, delay: Math.min(i, 4) * .09, ease: [.22, 1, .36, 1] }}
                onViewportEnter={i === 0 ? () => setPeek(true) : undefined}
              >
                {/* The first card half-turns once to hint that every card flips. */}
                <ProductFlipCard product={product} onEnquire={onEnquire} peek={i === 0 && peek} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-bottom">
        <p><span className="carousel-hint-desktop">Hover a card to flip it.</span><span className="carousel-hint-touch">Tap a card to flip it.</span> Good ingredients. Endless possibilities.</p>
        <div className="carousel-controls">
          <div className="carousel-progress" aria-hidden="true"><span style={{ width: `${((index + 1) / products.length) * 100}%` }} /></div>
          <span aria-live="polite">{pad(index + 1)} <span className="muted">/ {pad(products.length)}</span></span>
          <Button variant="outline" size="icon" aria-label="Previous products" onClick={() => api?.scrollPrev()}><ChevronLeft /></Button>
          <Button variant="outline" size="icon" aria-label="Next products" onClick={() => api?.scrollNext()}><ChevronRight /></Button>
        </div>
      </div>
    </>
  );
}
