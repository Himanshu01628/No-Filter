# No Filter Juice — Animated Juice Storefront

No Filter is a Next.js concept storefront for a fruit juice brand. The site pairs product and flavor discovery with animated brand storytelling, smooth page transitions, and a sample shopping cart.

## Features

- Brand story, juice flavors, and product showcases
- Scroll-based animation and interactive visual effects
- Responsive navigation and reusable storefront components
- Cart drawer and client-side cart state

This is a front-end project prototype. It is not connected to a payment processor, inventory system, or fulfillment service.

## Tech stack

- Next.js App Router, React, and TypeScript
- Three.js, React Three Fiber, and Drei
- GSAP, Framer Motion, and Lenis
- Tailwind CSS and custom CSS

## Getting started

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For a production build:

```bash
npm run build
npm start
```

## Project structure

- `src/app/` — pages and application layout
- `src/components/` — brand, navigation, and shopping UI
- `src/context/` — cart state
- `src/animations/`, `src/scenes/`, and `src/effects/` — animation and 3D systems
- `public/` — static assets

## Search visibility

The Next.js metadata title and description are in `src/app/layout.tsx`. Tailor them to the live brand and content before publishing. A production domain, crawlable page content, and verified sitemap/robots configuration are needed for search engines to discover a deployed site; README content alone cannot guarantee Google rankings.

## License

No license file is currently provided. Contact the repository owner before reuse.
