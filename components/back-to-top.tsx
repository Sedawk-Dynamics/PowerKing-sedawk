'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/** Floating "back to top" button whose ring fills as the page is read. */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  useMotionValueEvent(scrollY, 'change', value => setVisible(value > 900));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })}
          initial={{ opacity: 0, scale: .6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: .6, y: 16 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: .92 }}
        >
          <svg viewBox="0 0 48 48" className="back-to-top-ring" aria-hidden="true">
            <circle cx="24" cy="24" r="21" className="back-to-top-track" />
            <motion.circle cx="24" cy="24" r="21" className="back-to-top-fill" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
