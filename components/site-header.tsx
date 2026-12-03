'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Menu, Sprout, X } from 'lucide-react';
import { Magnetic } from '@/components/motion-kit';
import { Button } from '@/components/ui/button';

const links = [
  { id: 'collection', label: 'Our powders' },
  { id: 'story', label: 'Our story' },
  { id: 'process', label: 'Our process' },
  { id: 'business', label: 'For businesses' },
];

export function SiteHeader() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: .001 });

  useMotionValueEvent(scrollY, 'change', value => setScrolled(value > 40));

  // Highlight the nav link for whichever section owns the middle of the viewport.
  useEffect(() => {
    const sections = [...links.map(link => link.id), 'contact']
      .map(id => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(section => observer.observe(section));
    const reset = () => { if (window.scrollY < 300) setActive(null); };
    window.addEventListener('scroll', reset, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', reset); };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menu]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="announcement">ROOTED IN NATURE. CRAFTED WITH CARE. <span>Discover the PowderKing difference</span><Sprout size={14} /></div>
      <header className={scrolled ? 'is-scrolled' : undefined}>
        <a className="brand" href="#" aria-label="PowderKing home"><img src="/logo.jpg" alt="PowderKing — Pure Harvest, Premium Powders" /></a>
        <nav aria-label="Main navigation">
          {links.map(link => (
            <a href={`#${link.id}`} key={link.id} aria-current={active === link.id ? 'location' : undefined}>
              {link.label}
              {active === link.id && <motion.span layoutId="nav-indicator" className="nav-indicator" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            </a>
          ))}
        </nav>
        <span className="header-cta-wrap"><Magnetic strength={.25}><Button asChild className="header-cta button-shine"><a href="#contact">Let’s talk</a></Button></Magnetic></span>
        <button className="mobile-toggle" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-nav">{menu ? <X /> : <Menu />}</button>
        <AnimatePresence>
          {menu && (
            // Clip-path rather than height:'auto': measuring auto height makes Framer restore the
            // scroll position, which would cancel the smooth scroll started by tapping a link.
            <motion.nav id="mobile-nav" initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }} animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }} exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }} transition={{ duration: .35, ease: [.22, 1, .36, 1] }} className="mobile-nav" aria-label="Mobile navigation">
              {[...links, { id: 'contact', label: 'Contact us' }].map((link, i) => (
                <motion.a href={`#${link.id}`} key={link.id} onClick={() => setMenu(false)} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .05 + i * .05 }}>{link.label}</motion.a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
