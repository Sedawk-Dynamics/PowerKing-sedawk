'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

/** Floating chat shortcut with a soft pulse and a label that slides out on hover. */
export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919060900108"
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      aria-label="Chat with PowderKing on WhatsApp"
      initial={{ opacity: 0, scale: .5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 2.2, type: 'spring', stiffness: 260, damping: 18 }}
      whileTap={{ scale: .92 }}
    >
      <span className="whatsapp-pulse" aria-hidden="true" />
      <MessageCircle size={24} aria-hidden="true" />
      <span className="whatsapp-label">Chat on WhatsApp</span>
    </motion.a>
  );
}
