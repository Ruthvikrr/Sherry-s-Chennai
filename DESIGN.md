# DESIGN.md — Sherry's Chennai Design System

## 1. Brand Essence

Warm, gooey, and golden. Every visual element should trigger appetite and feel like a premium artisan bakery with viral social media energy.

## 2. Color Palette

| Role | Name | Hex |
|------|------|-----|
| Background | Creamy Vanilla | `#FDFBF7` |
| Surface/Cards | Warm Cream | `#FAF6EF` |
| Primary Text | Dark Ganache | `#3E2723` |
| Secondary Text | Mocha Brown | `#6D4C41` |
| Accent / Borders | Bakery Gold | `#D4AF37` |
| Viral Pop | Duck Yellow | `#FFD54F` |
| CTA Button | Warm Caramel | `#C8860A` |
| CTA Hover | Deep Toffee | `#A0690A` |
| Pure Veg Badge | Leaf Green | `#4CAF50` |

## 3. Typography

| Role | Font | Weight | Style |
|------|------|--------|-------|
| Display / H1 | Playfair Display | 700 | Italic for emotional words |
| H2 / H3 | Playfair Display | 600 | Normal |
| Body | DM Sans | 400 | Normal |
| Labels / Tags | DM Sans | 500 | Uppercase, letter-spaced |
| Captions | DM Sans | 400 | Italic |

## 4. Component Styles

- **Border Radius:** `rounded-2xl` (16px) on all cards and images
- **Image Hover:** `scale-105` zoom with `transition-transform duration-500`
- **Shadows:** `shadow-lg` with warm tint: `box-shadow: 0 8px 32px rgba(62,39,35,0.12)`
- **Buttons:** Pill-shaped (`rounded-full`), Bakery Gold border, Warm Caramel fill
- **Navbar:** Glass morphism — `backdrop-blur-md bg-white/70 border-b border-[#D4AF37]/30`
- **Section Dividers:** Thin Bakery Gold `1px` horizontal lines

## 5. Animation Tokens

- **Scroll Reveal:** Framer Motion `fadeInUp` — `y: 40 → 0`, `opacity: 0 → 1`, `duration: 0.7`
- **Hero Drizzle:** Slow-motion video background, `playbackRate: 0.6`
- **Carousel:** Smooth horizontal drag scroll with momentum
- **Badge Pulse:** Subtle `scale: 1 → 1.03` loop on Pure Veg badge

## 6. Design System Notes for Stitch Generation (REQUIRED BLOCK)

```
DESIGN SYSTEM (REQUIRED):
- Platform: Web, Desktop-first (responsive to mobile)
- Theme: Light, warm, premium patisserie with viral social energy
- Background: Creamy Vanilla (#FDFBF7) — warm off-white, never clinical white
- Surface/Cards: Warm Cream (#FAF6EF)
- Primary Text: Dark Ganache (#3E2723) — deep brown, almost black
- Secondary Text: Mocha Brown (#6D4C41)
- Primary Accent: Bakery Gold (#D4AF37) — borders, dividers, elegant lines
- Viral Pop Accent: Duck Yellow (#FFD54F) — Psyduck and Kinder feature cards
- CTA Color: Warm Caramel (#C8860A) for buttons
- Pure Veg Accent: Leaf Green (#4CAF50) for veg badge
- Font Headings: Playfair Display (serif), italic for emotional words like "Soulfully" and "Bliss"
- Font Body: DM Sans (sans-serif), clean and modern
- Border Radius: 16px (rounded-2xl) on all cards and images
- Image Hover: scale-105 zoom with smooth 500ms transition
- Shadows: Warm-tinted soft shadows (rgba(62,39,35,0.12))
- Navbar: Glass morphism with backdrop blur and gold border
- Buttons: Pill-shaped, Warm Caramel fill, Bakery Gold border
- Icons: Lucide React, stroke-width 1.5px, thin and elegant
- Mood: Mouth-watering, warm, gooey, golden — macro food photography aesthetic
```
