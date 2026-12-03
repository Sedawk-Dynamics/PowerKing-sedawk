'use client';

import { useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Leaf, Mail, MapPin, Package, Phone, Plus, Sprout, Sun, Wheat } from 'lucide-react';
import { BackToTop } from '@/components/back-to-top';
import { Magnetic, RevealLines, ScrollWords, VelocityMarquee } from '@/components/motion-kit';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { Hero } from '@/components/hero';
import { ProductCarousel } from '@/components/product-carousel';
import { RotatingSeal } from '@/components/rotating-seal';
import { SiteHeader } from '@/components/site-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatPrice, productPrices } from '@/lib/pricing';
import { products } from '@/lib/products';

const ease = [.22, 1, .36, 1] as const;
const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .15 }, transition: { duration: .7, ease } };
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: .08 } } };
const rise: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .6, ease } } };

/** Swatches for priced powders that do not have a jar photo yet. */
const swatches: Record<string, string> = { Banana: '#ffd23f' };
const swatchFor = (name: string) => products.find(p => p.name === name)?.color ?? swatches[name] ?? '#2fb35f';

const values = [
  { icon: Leaf, text: 'Naturally inspired' },
  { icon: Wheat, text: 'Farm-to-factory sourcing' },
  { icon: Sun, text: 'Carefully processed' },
  { icon: Sprout, text: 'Farmer-focused growth' },
];

const steps = [
  { icon: Sprout, title: 'Source with purpose', text: 'We work directly with farmers to source produce and build reliable, lasting relationships.' },
  { icon: Sun, title: 'Preserve the goodness', text: 'Careful dehydration transforms fresh produce into versatile, value-added ingredients.' },
  { icon: Package, title: 'Finish with care', text: 'Processing, quality checks and thoughtful packaging prepare each powder for its next chapter.' },
];

const services = [
  { title: 'Bulk supply', text: 'Dependable ingredient supply for food manufacturers, wholesalers, distributors and export markets.' },
  { title: 'Private label', text: 'Build your own brand with powder manufacturing and packaging tailored to your requirements.' },
  { title: 'Custom packaging', text: 'Explore packaging formats that suit your product, market and brand.' },
  { title: 'Tailored processing', text: 'Discuss particle sizes, blends and processing needs with our team.' },
];

const faqs = [
  { q: 'Can I order powders in bulk?', a: 'Yes. We work with wholesalers, retailers, food manufacturers and distributors. Share the product, quantity and packaging you need so our team can discuss availability and a quote.' },
  { q: 'Do you offer private-label manufacturing?', a: 'Yes. PowderKing offers private-label and custom packaging services. Tell us about your brand and requirements to start a conversation.' },
  { q: 'How can I request product specifications?', a: 'Contact our team for product specifications, current availability, packaging options and application guidance.' },
  { q: 'Where is PowderKing based?', a: 'Our registered office is in Chaubepur, Varanasi, Uttar Pradesh, India. You can find our full address and contact details below.' },
];

const interestOptions = [
  'General enquiry',
  ...Array.from(new Set([...products.map(p => p.name), ...productPrices.map(p => p.name)])).map(name => `${name} Powder`),
  'Bulk supply', 'Private label', 'Custom packaging', 'Full product range',
];

function ValuesMarquee() {
  const row = [...values, ...values];
  return (
    <div className="values-strip">
      <ul className="sr-only">{values.map(v => <li key={v.text}>{v.text}</li>)}</ul>
      <VelocityMarquee>
        <div className="values-group">
          {row.map(({ icon: Icon, text }, i) => <div key={`${text}-${i}`}><Icon size={22} /><span>{text}</span><i className="values-dot" /></div>)}
        </div>
      </VelocityMarquee>
    </div>
  );
}

function StoryArt() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [70, -50]);
  const rotate = useTransform(scrollYProgress, [0, 1], [18, 6]);
  return (
    <motion.div
      ref={ref}
      className="story-art"
      initial={{ clipPath: 'inset(10% 10% 10% 10% round 28px)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
      viewport={{ once: true, amount: .25 }}
      transition={{ duration: 1.2, ease }}
    >
      <div className="story-art-title">From the earth.<br /><em>For the everyday.</em></div>
      <motion.img style={{ y, rotate }} src="/products/green-chilli.webp" alt="Green Chilli Powder, carefully processed from farm produce" loading="lazy" />
      <RotatingSeal className="story-stamp" text="ROOTED IN SOMETHING GOOD ✦ " icon={<Sprout size={26} strokeWidth={1.3} />} />
      <span className="art-caption">THE BEAUTY OF SIMPLE INGREDIENTS</span>
    </motion.div>
  );
}

function spotlight(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
}

export default function Home() {
  const [interest, setInterest] = useState('General enquiry');
  const [prepared, setPrepared] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);
  const reduced = useReducedMotion();

  const enquire = (name: string) => {
    setInterest(name);
    setPrepared(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
  };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone')}\nCompany: ${f.get('company')}\nInterested in: ${interest}\n\n${f.get('message')}`;
    window.location.href = `mailto:care@powderkingfoods.com?subject=${encodeURIComponent('Website enquiry — ' + interest)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <SiteHeader />
      <main>
        <Hero products={products} />
        <ValuesMarquee />

        <section className="section collection" id="collection">
          <motion.div {...reveal} className="section-heading">
            <div><span className="eyebrow">THE POWDER COLLECTION</span><h2><RevealLines lines={['A little powder.', <em key="e">A whole lot of nature.</em>]} /></h2></div>
            <p>Vibrant vegetables, warming spices and botanical possibilities. Find your next essential ingredient.</p>
          </motion.div>
          <ProductCarousel products={products} onEnquire={enquire} />
          <motion.div {...reveal} className="price-list">
            <div className="price-list-heading"><h3>Find your everyday essential.</h3><p>Explore our powder prices.</p></div>
            <motion.div className="price-list-grid" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}>
              {productPrices.map(product => (
                <motion.button variants={rise} key={product.name} className="price-list-item" onClick={() => enquire(product.name + ' Powder')} aria-label={`Enquire about ${product.name} Powder, ${formatPrice(product.price)}`}>
                  <i className="price-swatch" style={{ background: swatchFor(product.name) }} aria-hidden="true" />
                  <span>{product.name} Powder</span>
                  <strong>{formatPrice(product.price)}</strong>
                  <Plus size={16} aria-hidden="true" />
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
          <div className="range-note"><span>Looking for something specific?</span> Ask about our wider range, including guava leaf powder. <button onClick={() => enquire('Full product range')}>Ask for the full range</button></div>
        </section>

        <section className="manifesto" aria-label="Our promise">
          <motion.span {...reveal} className="eyebrow">THE POWDERKING PROMISE</motion.span>
          <ScrollWords
            text="We see possibility in every harvest. Fresh produce from Indian farms, carefully dehydrated into versatile powders — creating more value for our farmers and more colour, flavour and ease for every kitchen."
            highlight={['harvest', 'farmers', 'kitchen']}
          />
          <motion.div {...reveal} className="manifesto-foot">
            <span><Sprout size={18} aria-hidden="true" /> Farm-to-factory sourcing</span>
            <span><Sun size={18} aria-hidden="true" /> Careful dehydration</span>
            <span><Package size={18} aria-hidden="true" /> Thoughtful packaging</span>
          </motion.div>
        </section>

        <section className="story-section" id="story">
          <StoryArt />
          <motion.div {...reveal} className="story-copy">
            <span className="eyebrow">OUR ROOTS RUN DEEP</span>
            <h2><RevealLines lines={['Good for your creations.', <em key="e">Better for our roots.</em>]} /></h2>
            <p>At PowderKing Agro Foods, we see possibility in every harvest. We transform fresh agricultural produce into versatile dehydrated powders, creating more value from what our farmers grow.</p>
            <p>Our journey begins with direct farmer relationships and continues through careful processing. Along the way, we work to reduce post-harvest losses, support livelihoods and create local opportunities.</p>
            <div className="founder-note"><span>“True success is measured by the positive impact we create.”</span><p>Pawan Sudhir Tiwari <small>Founder, CEO & Managing Director</small></p></div>
            <a href="#process" className="text-link">Discover how we work</a>
          </motion.div>
        </section>

        <section className="section process" id="process">
          <motion.div {...reveal} className="section-heading">
            <div><span className="eyebrow">THE CARE BEHIND EVERY JAR</span><h2><RevealLines lines={['Nature leads.', <em key="e">We take care of the rest.</em>]} /></h2></div>
            <p>A thoughtful journey from fresh produce to a dependable ingredient for your next creation.</p>
          </motion.div>
          <div className="process-grid">
            <motion.span className="process-line" aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: .5 }} transition={{ duration: 1.4, ease }} />
            {steps.map(({ icon: Icon, title, text }, i) => (
              <motion.article key={title} {...reveal} transition={{ duration: .6, delay: .2 + i * .18, ease }}>
                <div className="process-step"><span className="process-icon"><Icon size={26} strokeWidth={1.4} /></span><span className="process-number">0{i + 1}</span></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="business" id="business">
          <span className="business-blob business-blob-one" aria-hidden="true" />
          <span className="business-blob business-blob-two" aria-hidden="true" />
          <motion.div {...reveal} className="business-intro">
            <span className="eyebrow">GROW SOMETHING GREAT, TOGETHER</span>
            <h2><RevealLines lines={['Your vision.', 'Our ingredients.', <em key="e">Endless potential.</em>]} /></h2>
            <p>From growing food brands to established manufacturers, we help bring your next idea to life.</p>
            <Magnetic><Button asChild className="gold-button button-shine"><a href="#contact">Find your business solution <ArrowRight size={16} className="button-arrow" aria-hidden="true" /></a></Button></Magnetic>
          </motion.div>
          <motion.div className="business-services" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}>
            {services.map(({ title, text }, i) => (
              <motion.a href="#contact" variants={rise} key={title} className="service-card" onPointerMove={spotlight} onClick={() => setInterest(title)}>
                <span className="service-index">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <ArrowUpRight className="service-arrow" size={20} aria-hidden="true" />
              </motion.a>
            ))}
          </motion.div>
          <Leaf className="business-leaf" />
        </section>

        <section className="section faq-section">
          <motion.div {...reveal}><span className="eyebrow">A FEW HELPFUL ANSWERS</span><h2><RevealLines lines={['Curious by', <em key="e">nature?</em>]} /></h2></motion.div>
          <motion.div className="faq-list" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}>
            {faqs.map(({ q, a }, i) => (
              <motion.div variants={rise} className={`faq-item${faq === i ? ' is-open' : ''}`} key={q}>
                <button aria-expanded={faq === i} aria-controls={`faq-${i}`} onClick={() => setFaq(faq === i ? null : i)}>{q}<span className="faq-icon"><Plus size={18} /></span></button>
                <AnimatePresence initial={false}>
                  {faq === i && <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35, ease }}><p>{a}</p></motion.div>}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="contact-section" id="contact">
          <motion.div {...reveal} className="contact-copy">
            <span className="eyebrow">LET’S START A CONVERSATION</span>
            <h2><RevealLines lines={['Something good', <em key="e">starts here.</em>]} /></h2>
            <p>Looking for the right powder, a bulk supply partner or a fresh start for your brand? We’d love to hear from you.</p>
            <a href="tel:+919060900108"><Phone size={20} /><span>+91 90609 00108<small>Office hours: 9 AM – 6 PM IST</small></span></a>
            <a href="mailto:care@powderkingfoods.com"><Mail size={20} />care@powderkingfoods.com</a>
            <a href="https://www.google.com/maps?q=25.431169,83.109639" target="_blank" rel="noreferrer"><MapPin size={20} /><span>Shri Khatu Shyam Plaza, First Floor,<br />Kadipur Station Road, Chaubepur,<br />Varanasi, Uttar Pradesh 221104<small>View location on Google Maps</small></span></a>
          </motion.div>
          <motion.form {...reveal} transition={{ duration: .7, delay: .1, ease }} onSubmit={submit}>
            <h3>Tell us what you have in mind.</h3>
            <div className="form-grid">
              <label>Your name *<Input name="name" autoComplete="name" placeholder="Full name" required maxLength={120} /></label>
              <label>Email address *<Input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={200} /></label>
              <label>Phone number<Input name="phone" type="tel" autoComplete="tel" placeholder="+91" maxLength={25} /></label>
              <label>Company<Input name="company" autoComplete="organization" placeholder="Your company name" maxLength={160} /></label>
            </div>
            <label>I’m interested in<select value={interest} onChange={e => setInterest(e.target.value)}>{interestOptions.map(v => <option key={v}>{v}</option>)}</select></label>
            <label>Your message *<textarea name="message" placeholder="Tell us about your product, quantity or idea…" rows={4} required maxLength={5000} /></label>
            <Button type="submit" className="button-shine">Prepare email enquiry <ArrowRight size={16} className="button-arrow" aria-hidden="true" /></Button>
            <p className="form-note">Opens your email app with your enquiry ready to send.</p>
            <AnimatePresence>
              {prepared && <motion.p className="form-status" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Check size={18} />Your email draft is ready. Send it from your email app, or contact us directly above.</motion.p>}
            </AnimatePresence>
          </motion.form>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <a href="#" className="footer-brand"><img src="/logo.jpg" alt="PowderKing" /></a>
          <p>Pure Harvest, Premium Powders.<br />Rooted in nature. Made for possibility.</p>
          <a href="https://wa.me/919060900108" target="_blank" rel="noreferrer" className="text-link">Connect on WhatsApp</a>
        </div>
        <motion.div className="footer-wordmark" aria-hidden="true" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}>PowderKing</motion.div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} PowderKing Agro Foods Pvt. Ltd.</p>
          <span>With care, from Varanasi, India. <Leaf size={14} /></span>
          <a href="#collection">Explore the collection</a>
        </div>
      </footer>
      <WhatsAppButton />
      <BackToTop />
    </MotionConfig>
  );
}
