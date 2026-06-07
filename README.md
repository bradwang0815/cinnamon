# Cinnamon Health — Marketing Website

One-page marketing site for **Cinnamon Health** Ceylon Tea with Ceylon Cinnamon.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Features

- Bilingual EN/JP with toggle in the navbar (preference saved in browser)
- Custom ad photography for How to Enjoy, Product, Benefits, and Beauty sections
- Hero keeps your original tea cup flyer image

## Update Contact Email

Edit the placeholder email in [`src/data/content.ts`](src/data/content.ts):

```ts
export const CONTACT_EMAIL = 'info@cinnamonhealth.com';
```

## Tech Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Framer Motion (scroll animations)
- Lenis (smooth scroll)
- Lucide React (icons)

## Sections

1. Hero — product headline, tea cup image, steam animation, 5 tea bags tag
2. How to Enjoy — usage instructions (EN + JP)
3. What's Inside — pack contents
4. Health Benefits — Ceylon tea vs cinnamon benefits
5. Beauty & Wellness — skin and antioxidant focus
6. Trust Badges — 100% Natural, 100% Ceylon, Made in Sri Lanka
7. Contact CTA — email inquiry button
