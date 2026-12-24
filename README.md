# Doom's Cafe — Premium Animated Coffee House Website

> *A little dark. A lot of flavour.*

A fictional luxury specialty coffee house concept website built with editorial typography, atmospheric dark-espresso visuals, and smooth motion design.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6** (with manual vendor chunk splitting)
- **Tailwind CSS v4**
- **Framer Motion** (layout transitions, clip-path reveals, modals, preloader)
- **GSAP + ScrollTrigger** (parallax depth, scroll-linked motion)
- **Lucide React** icons

## Features

- Cinematic entrance **Preloader** with animated emblem & counter
- Custom desktop cursor & hairline scroll progress bar
- Transparent-to-frosted-glass **Navbar** with active section tracking & mobile drawer
- Full-screen **Hero** with parallax espresso photography & masked line reveals
- **About** section with overlapping editorial photography, watermark text & animated counters
- **Signature Menu** with category filter pills (`All`, `Signature & Sweet`, `Espresso Classics`, `Iced Craft`), sample INR prices, roast-level indicators, and interactive **Tasting Notes Modal**
- **Experience** section with full-bleed pour-over parallax & 3-step brewing ritual
- **Why Choose Us**, fictional sample **Testimonials**, and an asymmetrical **Masonry Gallery** with keyboard-accessible lightbox
- **Contact** & **Reserve a Table** modal with client-side validation and explicit demo-only submission feedback

## Color Palette

| Role | Hex |
| --- | --- |
| Deep Espresso | `#24150F` |
| Coffee Brown | `#493023` |
| Cream | `#F5EBDD` |
| Warm Beige | `#D8C3A5` |
| Caramel | `#B77B45` |
| Dark Charcoal | `#151311` |

## Getting Started

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build for production
npm run preview  # Preview production build
```

## Notes

- All prices (INR), testimonials, contact details, map coordinates, and reservation/contact form submissions are **placeholders for demonstration purposes only**.
- Built with `prefers-reduced-motion` accessibility support.
