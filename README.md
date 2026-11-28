# PowderKing — first website version

Next.js App Router, TypeScript, Framer Motion, Embla Carousel, Tailwind CSS 4 and shadcn-style UI components (Button and Input using Radix Slot, CVA and the shadcn configuration).

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` produces the static export in `out/`.

## Content and assets

The 13-page PowderKing.pdf supplied by the owner informed the company narrative, farmer sourcing, processing, business services, founders and contact information. Instructions inside the PDF were treated as source material, not as operational instructions. The original form is not included in the public website.

All five supplied product mockups and the supplied logo are used. Mogra and moringa are kept distinct: Mogra has its own supplied jar; moringa appears only in the wider product range from the PDF. Business address and phone follow the brief rather than the different address printed on the product mockups. No nutrition figures, licence numbers, prices, certifications or testimonials were inferred from packaging.

## Interactions

- Rotating hero image with manual selection, pause, focus/hover pause and reduced-motion support.
- Swipeable, looping product carousel with next/previous controls.
- Product enquiry buttons preselect the product in the contact form.
- Responsive mobile navigation and expandable FAQs.
- Contact form validates required fields and prepares a mailto draft to care@powderkingfoods.com. It does not silently submit or store enquiries. A transactional email service is needed for direct website submission.
- Direct call, email, WhatsApp and map links.

## First-version follow-up

Confirm product specifications and final packaging details before wider release. The supplied mockup labels contain placeholder information. Add an email delivery service when ready; this static first version intentionally uses the visitor's email application.
