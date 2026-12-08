# Simba Beverages Limited — Interactive Motion Website

A bespoke Framer Motion (`motion/react`), React 19, TypeScript, and Tailwind CSS v4 corporate and brand showcase for **Simba Beverages Limited** (Kibaha, Tanzania).

**Live Website:** https://simba-beverages.vercel.app

## Features

- **Official Brand Film Intro (`SblVideoIntro.tsx`)**: Auto-playing widescreen studio film opener with subtle edge feathering, audio toggle, live playback timecode scrubber, and instant skip/replay controls.
- **Box-Free One-by-One Hero Brand Slider (`SimbaCommercialHero.tsx`)**: Dynamic radial studio lighting, masked typography reveals, hairline pack format selection (`750 ml` / `200 ml`), keyboard & drag-swipe navigation, and automatic progression across 7 verified SBL brands (`Mizizi Spirit`, `Kingston Reserve`, `Polar Ice Vodka`, `Leo Waragi`, `Nkolo Mboka`, `Sura Vodka`, `Mentos Gin`).
- **Scroll-Linked Brand Exhibition (`SimbaMenuShowcase.tsx`)**: Horizontal scroll-driven portfolio runway (`useScroll` + `useSpring`), live category filters, radial-feathered bottle cards, staggered parallax craftsmanship pillars, and dual counter-flowing marquee.
- **Motion-Graphics Corporate Sections**: Rotating capability orbital dial (`CapabilitiesAndBrands.tsx`), animated Kibaha integrated hub SVG schematic (`ManufacturingSection.tsx`), 7-stage horizontal production conveyor (`ProductionProcess.tsx`), 2×3 radar quality matrix (`QualitySection.tsx`), continuous portfolio filmstrip (`FacilityGallery.tsx`), and full secondary routes (`About`, `Brands`, `Manufacturing`, `Quality`, `Careers`, `Contact`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
