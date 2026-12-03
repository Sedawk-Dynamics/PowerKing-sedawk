# PowderKing — first website version

Next.js App Router, TypeScript, Framer Motion, Embla Carousel, Tailwind CSS 4 and shadcn-style UI components (Button and Input using Radix Slot, CVA and the shadcn configuration). Type is Fraunces (display) and Manrope (text), self-hosted at build time through `next/font`. Motion and interaction styles live in `app/interactions.css`.

Colour theme ("spice market"): emerald `#0b6b45` from the logo leaf, saffron `#ff9f1c`, chilli `#ff4d2e` and berry `#d6336c` from the powders, on warm ivory `#fffaf2`. Each product's own accent (`lib/products.ts`) tints its card, flip side and the hero stage. The animated gradients, gradient buttons and section colour treatments live in `app/theme.css`, loaded last.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` produces the static export in `out/`.

## Content and assets

The 13-page PowderKing.pdf supplied by the owner informed the company narrative, farmer sourcing, processing, business services, founders and contact information. Instructions inside the PDF were treated as source material, not as operational instructions. The original form is not included in the public website.

All six product jars and the supplied logo are used. **Onion** (₹699) comes from a small supplied lifestyle photo (`public/products/onion-photo.png`): it was upscaled 4×, cut out of its scene, framed like the studio mockups and given a soft contact shadow; the garbled upscaled logo and net weight were redrawn ("NET WT. 100 g" from the photo). A higher-resolution studio shot would make it sharper still. The fifth product is **Moringa** (leaf powder, ₹749 in the price list). The supplied jar for it was mislabelled "Mogra" (jasmine), so `public/products/moringa.png` is that mockup corrected: the title, description, ingredient line and tagline now read Moringa, the powder is recoloured to leaf green and the mogra-specific nutrition values are blanked to "XX" like the green chilli mockup. Replace it with the final packaging photo when available. Business address and phone follow the brief rather than the different address printed on the product mockups. No nutrition figures, licence numbers, certifications or testimonials were inferred from packaging; prices come from `lib/pricing.ts`.

Product data lives in `lib/products.ts` (one list feeds the hero, the flip cards and the enquiry form). Jars are served as WebP (`*.webp`, ~140 KB each); the original PNGs stay in `public/products` as source files.

## Interactions

- Rotating hero showcase with manual selection, pause, focus/hover pause, an autoplay timer bar, pointer parallax, floating jars and reduced-motion support.
- Masked line-by-line headline reveal, rotating seals, a values marquee and scroll-triggered reveals throughout.
- Swipeable, looping product carousel of **flip cards**: hover (mouse) or tap/Enter (touch, keyboard) turns a card to show its description, uses, price and an Enquire button. The hidden face is `inert`, focus follows the flip, and reduced-motion users get a cross-fade instead of the 3D turn.
- Sticky header that condenses on scroll, a scroll-progress bar, an active-section indicator in the navigation and a back-to-top button with a reading-progress ring.
- Story image parallax with a clip-path reveal, an animated process timeline, cursor-spotlight business cards (each preselects that service in the form) and a footer wordmark with a travelling gold sheen.
- First-visit brand curtain (CSS-only, once per browser session; skipped for reduced motion), powder-dust particles in the hero tinted by the featured product, masked line reveals on every section heading, magnetic CTAs, a scroll-lit "PowderKing promise" statement, a marquee that surges and leans with scroll speed, a one-time peek on the first product card, a floating WhatsApp shortcut and a subtle film grain. These live in `components/motion-kit.tsx`, `components/intro-loader.tsx`, `components/powder-particles.tsx` and `app/enhancements.css`.
- Product enquiry buttons preselect the product in the contact form.
- Responsive mobile navigation and expandable FAQs.
- Contact form validates required fields and prepares a mailto draft to care@powderkingfoods.com. It does not silently submit or store enquiries. A transactional email service is needed for direct website submission.
- Direct call, email, WhatsApp and map links.

## First-version follow-up

Confirm product specifications and final packaging details before wider release. The supplied mockup labels contain placeholder information. Add an email delivery service when ready; this static first version intentionally uses the visitor's email application.
