# Sarthik — Creative Portfolio (React)

A React + Vite conversion of the original Sarthik art portfolio. The original visual direction, image assets, galleries, and contact links are retained, with an animation layer added.

## Stack
- React 18 + Vite
- React Router for client-side routes
- Framer Motion for route transitions and interactive hover states
- GSAP + ScrollTrigger for editorial reveals and scroll-based movement
- Lenis for smooth scrolling
- Lucide React for interface icons

## Run locally
1. Install Node.js 18 or newer.
2. Open this folder in a terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Routes
- `/` — Home, About, Gallery, Contact
- `/football` — Football artwork gallery
- `/anime` — Anime artwork gallery

## Project structure
```text
public/
  assets/       # Original portfolio imagery
  FOOTBALL/     # Original football artwork
src/
  App.jsx       # Layout, routes, page components and animations
  app.css       # React-specific responsive styles
  legacy.css    # Original portfolio styling
  main.jsx      # React entry point
```

## Animation notes
- Framer Motion animates route entry/exit and card hover.
- GSAP/ScrollTrigger handles hero, section, gallery and footer reveals.
- Lenis provides smooth wheel scrolling and synchronizes with ScrollTrigger.
- Reduced-motion preferences disable smooth scrolling and reduce CSS motion.
